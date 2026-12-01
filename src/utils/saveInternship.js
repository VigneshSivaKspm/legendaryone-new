export const INTERNSHIP_COLLECTION = "internshipApplications";

/**
 * Submits one validated internship application through the backend API so
 * Firestore stays locked against direct browser reads/writes.
 */
export async function saveInternshipApplication(values) {
  const res = await fetch("/api/internship", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.success) {
    const err = new Error(data?.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }

  return data;
}
