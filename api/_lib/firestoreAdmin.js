import crypto from "node:crypto";

const FIRESTORE_SCOPE = "https://www.googleapis.com/auth/datastore";
const DEFAULT_TOKEN_URI = "https://oauth2.googleapis.com/token";
const ID_ALPHABET =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

let cachedToken = null; // { key, token, expiresAt }
let inflightTokenPromise = null;

function stripWrappingQuotes(value) {
  if (
    (value.startsWith("'") && value.endsWith("'")) ||
    (value.startsWith('"') && value.endsWith('"'))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

/** Parses Firebase service account credentials from server environment variables. */
export function getServiceAccountConfig() {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_KEY?.trim();
  let creds;

  if (raw) {
    const cleaned = stripWrappingQuotes(raw);
    const jsonText = cleaned.startsWith("{")
      ? cleaned
      : Buffer.from(cleaned, "base64").toString("utf8");
    creds = JSON.parse(jsonText);
  } else if (
    process.env.FIREBASE_PROJECT_ID &&
    process.env.FIREBASE_CLIENT_EMAIL &&
    process.env.FIREBASE_PRIVATE_KEY
  ) {
    creds = {
      project_id: process.env.FIREBASE_PROJECT_ID.trim(),
      client_email: process.env.FIREBASE_CLIENT_EMAIL.trim(),
      private_key: process.env.FIREBASE_PRIVATE_KEY,
    };
  } else {
    throw new Error(
      "Missing FIREBASE_SERVICE_ACCOUNT_KEY environment variable.",
    );
  }

  if (!creds?.project_id || !creds?.client_email || !creds?.private_key) {
    throw new Error(
      "Invalid Firebase service account credentials: missing project_id, client_email, or private_key.",
    );
  }

  return {
    projectId: creds.project_id,
    clientEmail: creds.client_email,
    privateKey: creds.private_key.replace(/\\n/g, "\n"),
    tokenUri: creds.token_uri || DEFAULT_TOKEN_URI,
  };
}

function base64Url(input) {
  return Buffer.from(input).toString("base64url");
}

function createSignedJwt(creds) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = base64Url(
    JSON.stringify({
      iss: creds.clientEmail,
      scope: FIRESTORE_SCOPE,
      aud: creds.tokenUri,
      iat: now,
      exp: now + 3600,
    }),
  );
  const signingInput = `${header}.${payload}`;
  const signature = crypto
    .createSign("RSA-SHA256")
    .update(signingInput)
    .sign(creds.privateKey, "base64url");

  return `${signingInput}.${signature}`;
}

/** Exchanges a signed service-account JWT for a cached Google OAuth2 access token. */
export async function getFirestoreAccessToken(creds, forceRefresh = false) {
  const cacheKey = `${creds.projectId}:${creds.clientEmail}`;
  if (
    !forceRefresh &&
    cachedToken &&
    cachedToken.key === cacheKey &&
    cachedToken.expiresAt - 60_000 > Date.now()
  ) {
    return cachedToken.token;
  }

  if (!forceRefresh && inflightTokenPromise) {
    return inflightTokenPromise;
  }

  inflightTokenPromise = (async () => {
    const assertion = createSignedJwt(creds);
    const res = await fetch(creds.tokenUri, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
        assertion,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.access_token) {
      throw new Error(
        `Google OAuth token exchange failed (${res.status}): ${data.error_description || data.error || "Unknown error"}`,
      );
    }

    const expiresInMs = (Number(data.expires_in) || 3600) * 1000;
    cachedToken = {
      key: cacheKey,
      token: data.access_token,
      expiresAt: Date.now() + expiresInMs,
    };
    return cachedToken.token;
  })();

  try {
    return await inflightTokenPromise;
  } finally {
    inflightTokenPromise = null;
  }
}

function generateDocId(length = 20) {
  const bytes = crypto.randomBytes(length);
  let id = "";
  for (let i = 0; i < length; i++) {
    id += ID_ALPHABET[bytes[i] % ID_ALPHABET.length];
  }
  return id;
}

function toFirestoreValue(value) {
  if (value === null) return { nullValue: null };
  if (typeof value === "string") return { stringValue: value };
  if (typeof value === "boolean") return { booleanValue: value };
  if (typeof value === "number") {
    return Number.isInteger(value)
      ? { integerValue: String(value) }
      : { doubleValue: value };
  }
  if (value instanceof Date) return { timestampValue: value.toISOString() };
  if (Array.isArray(value)) {
    return { arrayValue: { values: value.map(toFirestoreValue) } };
  }
  if (typeof value === "object") {
    return { mapValue: { fields: toFirestoreFields(value) } };
  }
  return { stringValue: String(value) };
}

function toFirestoreFields(record) {
  const fields = {};
  for (const [key, value] of Object.entries(record)) {
    if (value !== undefined) {
      fields[key] = toFirestoreValue(value);
    }
  }
  return fields;
}

/**
 * Creates a new Firestore document with an authoritative server timestamp,
 * bypassing public Security Rules via the project's Admin service account.
 */
export async function createFirestoreDocument(
  collectionName,
  data,
  timestampField = "createdAt",
) {
  const creds = getServiceAccountConfig();
  const docId = generateDocId();
  const docName = `projects/${creds.projectId}/databases/(default)/documents/${collectionName}/${docId}`;
  const commitUrl = `https://firestore.googleapis.com/v1/projects/${creds.projectId}/databases/(default)/documents:commit`;

  const body = JSON.stringify({
    writes: [
      {
        update: {
          name: docName,
          fields: toFirestoreFields(data),
        },
        updateTransforms: [
          { fieldPath: timestampField, setToServerValue: "REQUEST_TIME" },
        ],
        currentDocument: { exists: false },
      },
    ],
  });

  let lastError;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const token = await getFirestoreAccessToken(creds, attempt > 1);
      const res = await fetch(commitUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body,
        signal: AbortSignal.timeout(10_000),
      });

      const json = await res.json().catch(() => ({}));
      if (res.ok) {
        return { id: docId, path: docName };
      }

      const msg = json?.error?.message || `Firestore commit failed (${res.status})`;
      const err = new Error(msg);
      err.status = res.status;

      // Retry only on auth refresh (401) or transient rate/server errors
      if (res.status === 401 || res.status === 429 || res.status >= 500) {
        lastError = err;
        await new Promise((r) => setTimeout(r, 300 * attempt));
        continue;
      }
      throw err;
    } catch (err) {
      lastError = err;
      if (err.status && err.status !== 401 && err.status !== 429 && err.status < 500) {
        throw err;
      }
      if (attempt < 3) {
        await new Promise((r) => setTimeout(r, 300 * attempt));
      }
    }
  }

  throw lastError;
}
