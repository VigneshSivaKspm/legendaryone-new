import React from "react";
import SEO from "../components/SEO";
import {
  MAX_LENGTHS,
  YEAR_OPTIONS,
  validateInternship,
} from "../utils/internshipValidation";
import { saveInternshipApplication } from "../utils/saveInternship";

const ICONS = {
  user: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
  idCard:
    "M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2",
  cap: "M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222",
  year: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  dates:
    "M8 7V3m8 4V3M3 10h18M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  layers:
    "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
  college: "M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z",
  phone:
    "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
  mail: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  code: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4",
  team: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
  badge:
    "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z",
  chart: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
  rocket: "M13 10V3L4 14h7v7l9-11h-7z",
  arrow: "M14 5l7 7m0 0l-7 7m7-7H3",
  check: "M5 13l4 4L19 7",
  globe:
    "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9",
};

const Icon = ({ name, className = "w-5 h-5", strokeWidth = 2 }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
      d={ICONS[name]}
    />
  </svg>
);

const BENEFITS = [
  { icon: "code", label: "Real-time Project Experience" },
  { icon: "team", label: "Mentorship from Industry Experts" },
  { icon: "badge", label: "Internship Certificate" },
  { icon: "chart", label: "Skill Development & Practical Exposure" },
  { icon: "rocket", label: "Career Guidance" },
];

// Same order as the certificate card on the internship poster
const FIELDS = [
  { name: "name", label: "Name", icon: "user", autoComplete: "name" },
  { name: "regNumber", label: "Reg Number", icon: "idCard" },
  { name: "className", label: "Class", icon: "cap", placeholder: "B.Sc CS" },
  { name: "year", label: "Year", icon: "year", options: YEAR_OPTIONS },
  { name: "dates", label: "From Date & To Date", icon: "dates" },
  {
    name: "title",
    label: "Title",
    icon: "layers",
    placeholder: "Web Development",
  },
  { name: "collegeName", label: "College Name", icon: "college" },
  {
    name: "phone",
    label: "Phone",
    icon: "phone",
    type: "tel",
    autoComplete: "tel",
  },
  {
    name: "email",
    label: "Email",
    icon: "mail",
    type: "email",
    autoComplete: "email",
  },
];

const EMPTY_FORM = Object.fromEntries(
  Object.keys(MAX_LENGTHS).map((key) => [key, ""]),
);

const Laurel = ({ flip = false }) => (
  <svg
    className={`hidden sm:block w-9 h-20 text-green-600/80 flex-shrink-0 ${flip ? "-scale-x-100" : ""}`}
    viewBox="0 0 36 80"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      d="M30 76C12 66 5 46 10 8"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {[
      [10, 12, -25],
      [8, 24, -40],
      [8, 37, -50],
      [11, 50, -60],
      [17, 62, -70],
    ].map(([x, y, r]) => (
      <g key={y} transform={`translate(${x} ${y})`}>
        <ellipse cx="-4" rx="3" ry="7" transform={`rotate(${r})`} />
        <ellipse cx="7" cy="-1" rx="3" ry="7" transform="rotate(35 7 -1)" />
      </g>
    ))}
  </svg>
);

// Best effort: the application is already stored in Firebase, so a failed email
// must not tell the student to submit again.
const notifyByEmail = (values) => {
  fetch("/api/internship", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
    keepalive: true,
  }).catch((err) => console.warn("Internship email not sent:", err));
};

const ApplicationForm = () => {
  const [fields, setFields] = React.useState(EMPTY_FORM);
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [errorField, setErrorField] = React.useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((f) => ({ ...f, [name]: value }));
    if (name === errorField) {
      setError(null);
      setErrorField(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const result = validateInternship(fields);
    setError(result.error);
    setErrorField(result.field);
    if (result.error) {
      form.elements[result.field]?.focus();
      return;
    }

    setSubmitting(true);
    try {
      await saveInternshipApplication(result.values);
      notifyByEmail(result.values);
      setSubmitted(true);
      setFields(EMPTY_FORM);
    } catch (err) {
      console.error("Internship application not saved:", err);
      setError(
        "We couldn't submit your application. Please check your connection and try again, or WhatsApp us on +91 790 459 6165.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-14" role="status">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-azure to-llime flex items-center justify-center mx-auto mb-6 shadow-xl">
          <Icon
            name="check"
            className="w-10 h-10 text-white"
            strokeWidth={2.5}
          />
        </div>
        <h4 className="font-display font-black text-2xl text-navy mb-2">
          Application Submitted!
        </h4>
        <p className="text-slate-600 text-sm max-w-xs mx-auto mb-6">
          Thank you for applying. Our team will contact you soon.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-sm font-bold text-azure hover:underline"
        >
          Submit another application
        </button>
      </div>
    );
  }

  const inputClass = (name) =>
    `w-full min-w-0 bg-transparent border-0 border-b-2 rounded-none px-1 py-1.5 text-sm font-semibold text-navy placeholder-slate-300 focus:outline-none transition-colors ${
      errorField === name
        ? "border-red-400"
        : "border-slate-200 focus:border-azure"
    }`;

  const inputProps = (name) => ({
    id: `intern-${name}`,
    name,
    value: fields[name],
    onChange: handleChange,
    required: true,
    "aria-invalid": errorField === name,
    "aria-describedby": errorField === name ? "intern-error" : undefined,
    className: inputClass(name),
  });

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="rounded-2xl border border-azure/25 bg-white px-4 divide-y divide-slate-100">
        {FIELDS.map((field) => (
          <div
            key={field.name}
            className="grid sm:grid-cols-[11.5rem_auto_1fr] items-center gap-x-2 gap-y-0.5 py-2.5"
          >
            <label
              htmlFor={`intern-${field.name === "dates" ? "fromDate" : field.name}`}
              className="flex items-center gap-2.5 text-[13px] font-bold text-navy"
            >
              <Icon
                name={field.icon}
                className="w-[18px] h-[18px] flex-shrink-0 text-azure"
              />
              {field.label}
            </label>
            <span
              className="hidden sm:block font-bold text-slate-400"
              aria-hidden="true"
            >
              :
            </span>

            {field.name === "dates" ? (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <input
                  type="date"
                  aria-label="From date"
                  {...inputProps("fromDate")}
                  className={`${inputClass("fromDate")} flex-1 basis-32`}
                />
                {/* Kept together so "to" wraps with the second date */}
                <div className="flex flex-1 basis-40 min-w-0 items-center gap-2">
                  <span className="text-xs font-semibold text-slate-400">
                    to
                  </span>
                  <input
                    type="date"
                    aria-label="To date"
                    min={fields.fromDate || undefined}
                    {...inputProps("toDate")}
                    className={`${inputClass("toDate")} flex-1`}
                  />
                </div>
              </div>
            ) : field.options ? (
              <select {...inputProps(field.name)}>
                <option value="">Select year</option>
                {field.options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={field.type || "text"}
                maxLength={MAX_LENGTHS[field.name]}
                autoComplete={field.autoComplete}
                placeholder={field.placeholder}
                {...inputProps(field.name)}
              />
            )}
          </div>
        ))}
      </div>

      {error && (
        <p
          id="intern-error"
          role="alert"
          className="mt-4 bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm font-semibold"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-5 w-full py-4 bg-gradient-to-r from-[#0b2a6f] to-azure text-white font-bold rounded-full shadow-azure-md hover:shadow-azure-lg hover:-translate-y-0.5 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 text-sm flex items-center justify-center gap-3 group"
      >
        {submitting ? "Submitting…" : "Apply for Internship Now"}
        {!submitting && (
          <span className="w-7 h-7 rounded-full bg-white text-azure flex items-center justify-center group-hover:translate-x-1 transition-transform">
            <Icon name="arrow" className="w-4 h-4" strokeWidth={2.5} />
          </span>
        )}
      </button>
    </form>
  );
};

const Internship = ({ hideSEO = false }) => {
  // The home page already has its own h1
  const Heading = hideSEO ? "h2" : "h1";

  const scrollToForm = () => {
    document
      .getElementById("internship-form")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById("intern-name")?.focus({ preventScroll: true });
  };

  return (
    <>
      {!hideSEO && (
        <SEO
          title="Student Internship Program | Apply Now — Legendary One"
          description="Apply for an internship at Legendary One. Real-time project experience, mentorship from industry experts, skill development, career guidance and an internship certificate."
          pathname="/internship"
          keywords="internship for students, college internship Tamil Nadu, IT internship Erode, internship Gobi, web development internship, internship certificate"
        />
      )}

      <section
        id="internship"
        className={`relative overflow-hidden bg-gradient-to-br from-white via-blue-50/60 to-white ${
          hideSEO ? "py-24" : "pt-36 pb-24"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-14 lg:gap-12 items-start">
          {/* Invitation */}
          <div>
            <Heading
              className="font-display font-black italic text-4xl sm:text-5xl text-navy leading-tight mb-5"
              data-aos="fade-up"
            >
              Inviting Students for
              <span className="block text-5xl sm:text-7xl uppercase pr-2 bg-gradient-to-r from-[#0b2a6f] to-azure bg-clip-text text-transparent">
                Internship
              </span>
            </Heading>
            <div
              className="w-40 h-1.5 rounded-full bg-gradient-to-r from-llime to-green-500 mb-6"
              aria-hidden="true"
            />
            <p
              className="text-slate-600 text-lg italic max-w-md mb-10"
              data-aos="fade-up"
              data-aos-delay="80"
            >
              Kickstart your career with real-time industry experience at
              Legendary One.
            </p>

            <ul className="space-y-4 mb-10">
              {BENEFITS.map((benefit, i) => (
                <li
                  key={benefit.label}
                  className="flex items-center gap-4"
                  data-aos="fade-up"
                  data-aos-delay={i * 60}
                >
                  <span
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-card ${
                      i % 2
                        ? "bg-green-50 text-green-600"
                        : "bg-blue-100/70 text-[#0b2a6f]"
                    }`}
                  >
                    <Icon name={benefit.icon} className="w-7 h-7" />
                  </span>
                  <span className="font-bold text-navy">{benefit.label}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={scrollToForm}
              className="lg:hidden w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 bg-gradient-to-r from-[#0b2a6f] to-azure text-white font-bold rounded-full shadow-azure-md text-sm mb-8"
            >
              Apply for Internship Now
              <Icon name="arrow" className="w-4 h-4" strokeWidth={2.5} />
            </button>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-navy font-bold">
              <a
                href="https://legendaryone.in"
                className="inline-flex items-center gap-2 hover:text-azure transition-colors"
              >
                <Icon name="globe" />
                legendaryone.in
              </a>
              <a
                href="tel:+917904596165"
                className="inline-flex items-center gap-2 hover:text-azure transition-colors"
              >
                <Icon name="phone" />
                +91 790 459 6165
              </a>
            </div>
          </div>

          {/* Certificate-style application form */}
          <div id="internship-form" className="relative pt-9 scroll-mt-28">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10 w-[72px] h-[72px] rounded-full bg-[#0b2a6f] border-4 border-white shadow-azure-md flex items-center justify-center text-white">
              <Icon name="badge" className="w-9 h-9" />
            </div>
            <div className="rounded-3xl p-[3px] bg-gradient-to-br from-llime via-lcyan to-azure shadow-lift">
              <div className="rounded-[21px] bg-gradient-to-b from-white to-slate-50 px-4 sm:px-6 pt-14 pb-6">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <Laurel />
                  <h3 className="text-center font-display font-black uppercase text-2xl sm:text-3xl text-[#0b2a6f] leading-tight">
                    Internship
                    <br />
                    Certificate
                  </h3>
                  <Laurel flip />
                </div>
                <p className="w-fit mx-auto mb-3 px-6 py-1.5 bg-gradient-to-r from-[#0b2a6f] via-azure to-[#0b2a6f] text-white text-[11px] font-bold uppercase tracking-[0.2em] text-center">
                  Issued by Legendary One
                </p>
                <p className="text-center text-slate-500 text-xs mb-5">
                  Fill in your details to apply. All fields are required.
                </p>
                <ApplicationForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Internship;
