// Shared by the internship form (browser) and /api/internship (server) so both
// apply exactly the same rules.

export const YEAR_OPTIONS = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
  "5th Year",
];

export const MAX_LENGTHS = {
  name: 80,
  regNumber: 40,
  className: 80,
  year: 20,
  fromDate: 10,
  toDate: 10,
  title: 120,
  collegeName: 150,
  phone: 20,
  email: 120,
};

const REQUIRED_MESSAGES = {
  name: "Please enter your name",
  regNumber: "Please enter your register number",
  className: "Please enter your class",
  year: "Please select your year",
  fromDate: "Please choose the internship start date",
  toDate: "Please choose the internship end date",
  title: "Please enter the internship title",
  collegeName: "Please enter your college name",
  phone: "Please enter your phone number",
  email: "Please enter your email address",
};

const isRealDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  // Rejects impossible dates such as 2026-02-31, which Date silently rolls over
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

// Returns the trimmed values plus the first problem found (error is null when
// everything is valid).
export function validateInternship(input) {
  const values = {};
  for (const key of Object.keys(MAX_LENGTHS)) {
    const raw = input?.[key];
    values[key] = typeof raw === "string" ? raw.trim() : "";
  }

  const fail = (field, error) => ({ values, field, error });

  for (const [key, max] of Object.entries(MAX_LENGTHS)) {
    if (!values[key]) return fail(key, REQUIRED_MESSAGES[key]);
    if (values[key].length > max) {
      return fail(key, `Please keep this under ${max} characters`);
    }
  }

  if (!YEAR_OPTIONS.includes(values.year)) {
    return fail("year", REQUIRED_MESSAGES.year);
  }
  if (!isRealDate(values.fromDate)) {
    return fail("fromDate", REQUIRED_MESSAGES.fromDate);
  }
  if (!isRealDate(values.toDate)) {
    return fail("toDate", REQUIRED_MESSAGES.toDate);
  }
  // YYYY-MM-DD strings sort chronologically
  if (values.toDate < values.fromDate) {
    return fail("toDate", "The end date cannot be before the start date");
  }

  const digits = values.phone.replace(/\D/g, "");
  if (
    !/^\+?[\d\s()-]+$/.test(values.phone) ||
    digits.length < 10 ||
    digits.length > 15
  ) {
    return fail("phone", "Please enter a valid phone number");
  }
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(values.email)) {
    return fail("email", "Please enter a valid email address");
  }

  return { values, field: null, error: null };
}
