import nodemailer from "nodemailer";
import { validateInternship } from "../src/utils/internshipValidation.js";
import { createFirestoreDocument } from "./_lib/firestoreAdmin.js";

const INTERNSHIP_COLLECTION = "internshipApplications";

function isEmailConfigured() {
  const user = process.env.GMAIL_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.trim();
  return Boolean(
    user &&
      pass &&
      user !== "your-email@gmail.com" &&
      pass !== "xxxx xxxx xxxx xxxx",
  );
}

function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return String(text).replace(/[&<>"']/g, (m) => map[m]);
}

// "2026-12-01" -> "01-12-2026"
const formatDate = (iso) => iso.split("-").reverse().join("-");

async function sendWithRetry(transporter, mailOptions, retries = 3) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await transporter.sendMail(mailOptions);
    } catch (error) {
      console.error(
        `[internship] Email attempt ${attempt} failed:`,
        error.message,
      );
      if (attempt === retries) throw error;
      await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
    }
  }
}

const layout = (subtitle, body) => `
  <!DOCTYPE html>
  <html>
  <head><meta charset="utf-8"></head>
  <body style="margin:0;padding:0;background:#f1f5f9;font-family:Arial,sans-serif;">
    <div style="max-width:600px;margin:32px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
      <div style="background:linear-gradient(135deg,#001e3c 0%,#0047ab 100%);padding:28px 32px;text-align:center;">
        <div style="font-size:28px;font-weight:900;color:#fff;letter-spacing:-0.5px;">LEGENDARY <span style="color:#c8f078;">ONE</span></div>
        <div style="color:#94aabf;font-size:13px;margin-top:4px;">${subtitle}</div>
      </div>
      <div style="padding:28px 32px;">${body}</div>
      <div style="padding:16px 32px;background:#f8faff;border-top:1px solid #e2e8f0;text-align:center;color:#94a3b8;font-size:11px;">
        Legendary One · Gobi, Erode, Tamil Nadu, India · legendaryone.in
      </div>
    </div>
  </body>
  </html>
`;

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { values, error } = validateInternship(req.body || {});
  if (error) return res.status(400).json({ error });

  let saved;
  try {
    saved = await createFirestoreDocument(INTERNSHIP_COLLECTION, {
      ...values,
      status: "new",
    });
  } catch (err) {
    console.error("[internship] Firestore save failed:", err);
    return res.status(502).json({
      error:
        "We couldn't save your application right now. Please try again shortly.",
    });
  }

  let emailSent = false;
  if (isEmailConfigured()) {
    // Created per request so local `node server.js` has loaded .env first
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER.trim(),
        pass: process.env.GMAIL_APP_PASSWORD.trim(),
      },
    });

    const rows = [
      ["Name", values.name],
      ["Reg Number", values.regNumber],
      ["Class", values.className],
      ["Year", values.year],
      ["From Date", formatDate(values.fromDate)],
      ["To Date", formatDate(values.toDate)],
      ["Title", values.title],
      ["College Name", values.collegeName],
      ["Phone", values.phone],
      ["Email", values.email],
    ]
      .map(
        ([label, value]) => `
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;width:130px;color:#64748b;font-size:13px;font-weight:600;">${label}</td>
          <td style="padding:10px 0;border-bottom:1px solid #f1f5f9;color:#0f172a;font-size:14px;font-weight:700;">${escapeHtml(value)}</td>
        </tr>`,
      )
      .join("");

    // Notifications are best-effort: the application is already saved in
    // Firestore, so an email failure must not fail the student's submission.
    try {
      await sendWithRetry(transporter, {
        from: `"Legendary One Website" <${process.env.GMAIL_USER.trim()}>`,
        to: process.env.CONTACT_EMAIL?.trim() || process.env.GMAIL_USER.trim(),
        replyTo: values.email,
        subject: `🎓 Internship Application — ${values.name} | ${values.collegeName}`,
        html: layout(
          "New Internship Application",
          `<table style="width:100%;border-collapse:collapse;">${rows}</table>`,
        ),
      });
      emailSent = true;
    } catch (err) {
      console.warn("[internship] Business notification failed:", err.message);
    }

    if (emailSent) {
      try {
        await sendWithRetry(transporter, {
          from: `"Legendary One" <${process.env.GMAIL_USER.trim()}>`,
          to: values.email,
          subject: "We've received your internship application — Legendary One",
          html: layout(
            "Internship Application Received",
            `<p style="color:#0f172a;font-size:18px;font-weight:800;margin:0 0 12px;">Hi ${escapeHtml(values.name)}!</p>
             <p style="color:#475569;font-size:14px;line-height:1.7;margin:0 0 20px;">Thank you for applying for an internship at <strong>Legendary One</strong>. Our team will contact you soon.</p>
             <table style="width:100%;border-collapse:collapse;">${rows}</table>`,
          ),
        });
      } catch {
        // Team has already been notified; missing applicant receipt is non-fatal
      }
    }
  }

  return res.status(200).json({
    success: true,
    id: saved.id,
    emailSent,
  });
}
