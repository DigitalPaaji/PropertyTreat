
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiPhone,
  FiMail,
  FiMapPin,
  FiInstagram,
  FiFacebook,
  FiLinkedin,
  FiCheck,
  FiLoader,
  FiAlertCircle,
} from "react-icons/fi";

import Testimonials from "@/components/common/Testimonials";
import { api } from "@/lib/api";

// ==========================================
// DEFAULT CONTENT
// Used while loading or if fields are missing.
// ==========================================

const DEFAULT_FIELDS = [
  {
    name: "name",
    label: "Full Name",
    type: "text",
    placeholder: "Your name",
    required: true,
    enabled: true,
    order: 0,
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    placeholder: "Your email address",
    required: true,
    enabled: true,
    order: 1,
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    placeholder: "Your phone number",
    required: false,
    enabled: true,
    order: 2,
  },
  {
    name: "service",
    label: "Service Interested In",
    type: "select",
    placeholder: "Select a service",
    required: false,
    enabled: true,
    options: [
      "Smart Security & Access",
      "Window Films & Glass Protection",
      "Surface Protection / PPF",
      "Wraps & Surface Customization",
      "Signs, Stickers & Decals",
      "Blinds & Window Coverings",
      "Smart Lighting",
      "Audio & Entertainment",
      "Smart Home & Connectivity",
      "Property Care",
      "Commercial Property Solutions",
      "Other",
    ],
    order: 3,
  },
  {
    name: "subject",
    label: "Subject",
    type: "text",
    placeholder: "What is your enquiry about?",
    required: true,
    enabled: true,
    order: 4,
  },
  {
    name: "message",
    label: "Message",
    type: "textarea",
    placeholder: "Tell us a little about your project...",
    required: true,
    enabled: true,
    order: 5,
  },
];

const DEFAULT_CONTACT = {
  banner: {
    eyebrow: "PROPERTY TREAT CANADA",
    title: "Contact Us.",
    description:
      "Have a property project in mind? Let's talk about the right solutions for your space.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85",
  },
  intro: {
    eyebrow: "GET IN TOUCH",
    heading: "Let's make your property work better for you.",
    description:
      "From smart security and automation to window films, custom finishes, lighting and property care, we're here to help you explore the possibilities.",
    secondaryDescription:
      "Tell us what you have in mind. Whether it's a small installation or a complete property improvement project, we'd love to hear from you.",
  },
  contactDetails: {
    phone: "",
    email: "",
    location: "Serving Residential & Commercial Properties",
    workingHours: "Contact us for availability",
  },
  form: {
    eyebrow: "SEND AN ENQUIRY",
    title: "Get in Touch",
    description:
      "Share your goals and tell us a little about your property project. We'll be happy to hear from you.",
    submitLabel: "Send an Enquiry",
    successMessage:
      "Your enquiry has been submitted successfully.",
    fields: DEFAULT_FIELDS,
  },
  socialLinks: [],
  mapEmbedUrl: "",
};

const CONTACT_BANNER_IMAGE =
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85";
// ==========================================
// HELPERS
// ==========================================

const getImage = (path) => {
  if (!path) return "";

  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const apiUrl =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

  const baseUrl = apiUrl.replace(/\/api\/?$/, "");

  return `${baseUrl}${path.startsWith("/") ? "" : "/"}${path}`;
};

const getSocialIcon = (name = "") => {
  const value = name.toLowerCase();

  if (value.includes("instagram")) return FiInstagram;
  if (value.includes("facebook")) return FiFacebook;
  if (value.includes("linkedin")) return FiLinkedin;

  return FiArrowUpRight;
};

const getFields = (contact) => {
  const fields = contact?.form?.fields;

  if (!Array.isArray(fields)) {
    return DEFAULT_FIELDS;
  }

  return fields
    .filter((field) => field && field.enabled !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0));
};

// ==========================================
// ANIMATION
// ==========================================

const Reveal = ({
  children,
  delay = 0,
  className = "",
}) => (
  <motion.div
    initial={{ opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{
      duration: 0.7,
      delay,
      ease: [0.22, 1, 0.36, 1],
    }}
    className={className}
  >
    {children}
  </motion.div>
);

// ==========================================
// DYNAMIC CONTACT FIELD
// ==========================================

function ContactField({ field }) {
  const commonClasses =
    "w-full border-b border-[#DCD9D3] bg-transparent px-0 py-3 text-sm text-[#242321] outline-none transition-colors placeholder:text-[#A19D96] focus:border-[#E76425]";

  const fieldName = field.name;
  const fieldType = field.type || "text";

  if (fieldType === "textarea") {
    return (
      <div className="w-full">
        <label
          htmlFor={fieldName}
          className="mb-1 block text-xs font-medium text-[#77716C]"
        >
          {field.label}
          {field.required && (
            <span className="ml-1 text-[#E76425]">*</span>
          )}
        </label>

        <textarea
          id={fieldName}
          name={fieldName}
          placeholder={field.placeholder || field.label}
          required={Boolean(field.required)}
          rows={4}
          className={`${commonClasses} resize-none`}
        />
      </div>
    );
  }

  if (fieldType === "select") {
    return (
      <div className="w-full">
        <label
          htmlFor={fieldName}
          className="mb-1 block text-xs font-medium text-[#77716C]"
        >
          {field.label}
          {field.required && (
            <span className="ml-1 text-[#E76425]">*</span>
          )}
        </label>

        <select
          id={fieldName}
          name={fieldName}
          required={Boolean(field.required)}
          defaultValue=""
          className={`${commonClasses} cursor-pointer`}
        >
          <option value="" disabled>
            {field.placeholder || `Select ${field.label}`}
          </option>

          {(Array.isArray(field.options) ? field.options : []).map(
            (option, index) => {
              const value =
                typeof option === "object"
                  ? option.value || option.label
                  : option;

              const label =
                typeof option === "object"
                  ? option.label || option.value
                  : option;

              return (
                <option key={`${value}-${index}`} value={value}>
                  {label}
                </option>
              );
            }
          )}
        </select>
      </div>
    );
  }

  return (
    <div className="w-full">
      <label
        htmlFor={fieldName}
        className="mb-1 block text-xs font-medium text-[#77716C]"
      >
        {field.label}
        {field.required && (
          <span className="ml-1 text-[#E76425]">*</span>
        )}
      </label>

      <input
        id={fieldName}
        type={fieldType}
        name={fieldName}
        placeholder={field.placeholder || field.label}
        required={Boolean(field.required)}
        className={commonClasses}
      />
    </div>
  );
}

// ==========================================
// MAIN CONTACT PAGE
// ==========================================

export default function ContactPage() {
  const [contact, setContact] = useState(DEFAULT_CONTACT);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [formError, setFormError] = useState("");

  // ========================================
  // FETCH CONTACT SETTINGS
  // ========================================

  const fetchContact = useCallback(async () => {
    try {
      setLoading(true);
      setLoadError("");

      const response = await api.getContact();

      const data = response?.data || response?.contact || {};

      setContact((previous) => ({
        ...previous,
        ...data,

        banner: {
          ...previous.banner,
          ...(data.banner || {}),
        },

        intro: {
          ...previous.intro,
          ...(data.intro || {}),
        },

        contactDetails: {
          ...previous.contactDetails,
          ...(data.contactDetails || {}),
        },

        form: {
          ...previous.form,
          ...(data.form || {}),
          fields: Array.isArray(data.form?.fields)
            ? data.form.fields
            : previous.form.fields,
        },

        socialLinks: Array.isArray(data.socialLinks)
          ? data.socialLinks
          : previous.socialLinks,
      }));
    } catch (error) {
      console.error("Contact settings error:", error);

      setLoadError(
        "Unable to load the latest contact information. Showing default content."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchContact();
  }, [fetchContact]);

  // ========================================
  // SUBMIT ENQUIRY
  // ========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formElement = e.currentTarget;

    setSubmitting(true);
    setFormStatus("");
    setFormError("");

    try {
      const formData = new FormData(formElement);
      const values = Object.fromEntries(formData.entries());

      const response = await api.submitEnquiry(values);

      setFormStatus(
        response?.message ||
          contact.form?.successMessage ||
          "Your enquiry has been submitted successfully."
      );

      formElement.reset();
    } catch (error) {
      console.error("Enquiry submission error:", error);

      setFormError(
        error.message ||
          "Unable to submit your enquiry. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ========================================
  // DATA
  // ========================================

  const banner = contact.banner || DEFAULT_CONTACT.banner;
  const intro = contact.intro || DEFAULT_CONTACT.intro;

  const details = {
    ...DEFAULT_CONTACT.contactDetails,
    ...(contact.contactDetails || {}),
  };

  const form = {
    ...DEFAULT_CONTACT.form,
    ...(contact.form || {}),
  };

  const fields = getFields(contact);

  const socialLinks = Array.isArray(contact.socialLinks)
    ? contact.socialLinks.filter(
        (item) =>
          item &&
          item.enabled !== false &&
          item.href
      )
    : [];

  const mapUrl = contact.mapEmbedUrl || "";

  // ========================================
  // RENDER
  // ========================================

  return (
    <main className="overflow-hidden bg-white text-[#1D1C1A]">

      {/* ================================== */}
      {/* PAGE BANNER */}
      {/* ================================== */}

      <section className="px-3 pb-4 pt-28 md:px-5 md:pt-32">
        <Reveal>
          <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[18px] bg-[#262321]">

      <div className="relative h-[260px] sm:h-[320px] md:h-[390px]">
  <img
    src={CONTACT_BANNER_IMAGE}
    alt="Property Treat Canada"
    className="absolute inset-0 h-full w-full object-cover"
  />

  <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-black/10" />

  <div className="absolute inset-0 flex flex-col justify-center px-7 sm:px-12 md:px-16">
    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
      {banner.eyebrow || "PROPERTY TREAT CANADA"}
    </p>

    <h1 className="text-4xl font-medium tracking-[-0.05em] text-white sm:text-5xl md:text-6xl">
      {banner.title || "Contact Us."}
    </h1>

    <p className="mt-4 max-w-md text-sm leading-6 text-white/75">
      {banner.description}
    </p>
  </div>

  <div className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 rotate-90 text-[48px] font-medium tracking-[-0.06em] text-white/20 lg:block">
    CONNECT
  </div>

  <div className="absolute bottom-0 right-5 rounded-t-xl bg-white px-6 py-3 sm:right-10">
    <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em]">
      <Link
        href="/"
        className="text-[#89847E] transition-colors hover:text-[#E76425]"
      >
        Home
      </Link>

      <span className="text-[#E76425]">/</span>

      <span className="text-[#1D1C1A]">Contact</span>
    </div>
  </div>
</div>
          </div>
        </Reveal>
      </section>

      {/* ================================== */}
      {/* CONTACT INFORMATION + FORM */}
      {/* ================================== */}

      <section className="px-5 py-16 md:px-10 md:py-24 lg:px-16 xl:px-24">
        <div className="mx-auto grid max-w-[1450px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

          {/* LEFT CONTENT */}

          <Reveal>
            <div className="flex h-full flex-col justify-center">

              <p className="mb-5 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#E76425]">
                <span className="h-px w-7 bg-[#E76425]" />
                {intro.eyebrow || "GET IN TOUCH"}
              </p>

              <h2 className="max-w-lg text-3xl font-medium leading-[1.14] tracking-[-0.045em] sm:text-4xl md:text-5xl">
                {intro.heading}
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-[#77716C]">
                {intro.description}
              </p>

              {intro.secondaryDescription && (
                <p className="mt-4 max-w-md text-sm leading-7 text-[#77716C]">
                  {intro.secondaryDescription}
                </p>
              )}

              {/* CONTACT DETAILS */}

              <div className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2">

                {/* PHONE */}

                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8EEEC] text-[#E76425]">
                      <FiPhone />
                    </span>

                    <h3 className="text-sm font-semibold">
                      {details.phoneLabel || "Call Us"}
                    </h3>
                  </div>

                  {details.phone ? (
                    <a
                      href={`tel:${details.phone.replace(/[^\d+]/g, "")}`}
                      className="text-sm text-[#77716C] transition-colors hover:text-[#E76425]"
                    >
                      {details.phone}
                    </a>
                  ) : (
                    <p className="text-sm text-[#A19D96]">
                      Phone details coming soon
                    </p>
                  )}
                </div>

                {/* LOCATION */}

                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8EEEC] text-[#E76425]">
                      <FiMapPin />
                    </span>

                    <h3 className="text-sm font-semibold">
                      {details.locationLabel || "Our Service Area"}
                    </h3>
                  </div>

                  <p className="max-w-[220px] text-sm leading-6 text-[#77716C]">
                    {details.location}
                  </p>
                </div>

                {/* EMAIL */}

                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8EEEC] text-[#E76425]">
                      <FiMail />
                    </span>

                    <h3 className="text-sm font-semibold">
                      {details.emailLabel || "Email"}
                    </h3>
                  </div>

                  {details.email ? (
                    <a
                      href={`mailto:${details.email}`}
                      className="break-all text-sm text-[#77716C] transition-colors hover:text-[#E76425]"
                    >
                      {details.email}
                    </a>
                  ) : (
                    <p className="text-sm text-[#A19D96]">
                      Email details coming soon
                    </p>
                  )}
                </div>

                {/* AVAILABILITY */}

                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8EEEC] text-[#E76425]">
                      <FiCheck />
                    </span>

                    <h3 className="text-sm font-semibold">
                      {details.hoursLabel || "Availability"}
                    </h3>
                  </div>

                  <p className="text-sm text-[#77716C]">
                    {details.workingHours}
                  </p>
                </div>

              </div>

              {/* SOCIAL LINKS */}

              {socialLinks.length > 0 && (
                <div className="mt-10 border-t border-[#EAE7E2] pt-7">

                  <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#77716C]">
                    {contact.socialHeading || "Follow Property Treat"}
                  </p>

                  <div className="flex gap-3">
                    {socialLinks.map((social, index) => {
                      const Icon = getSocialIcon(
                        social.name || social.platform
                      );

                      return (
                        <a
                          key={social._id || social.name || index}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.name || social.platform}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE7E2] text-[#5E5A55] transition-all hover:border-[#E76425] hover:bg-[#E76425] hover:text-white"
                        >
                          <Icon size={14} />
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
          </Reveal>

          {/* RIGHT FORM */}

          <Reveal delay={0.15}>
            <div className="rounded-[20px] bg-[#F5F5F4] p-6 sm:p-9 md:p-12">

              <div className="mb-8">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#E76425]">
                  {form.eyebrow || "SEND AN ENQUIRY"}
                </p>

                <h3 className="text-2xl font-medium tracking-[-0.04em] md:text-3xl">
                  {form.title || "Get in Touch"}
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-6 text-[#858078]">
                  {form.description}
                </p>
              </div>

              {loading ? (
                <div className="flex min-h-[250px] items-center justify-center">
                  <div className="flex items-center gap-3 text-sm text-[#77716C]">
                    <FiLoader className="animate-spin text-[#E76425]" />
                    Loading contact form...
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >

                  {fields.map((field, index) => (
                    <ContactField
                      key={field._id || field.name || index}
                      field={field}
                    />
                  ))}

                  <div className="pt-3">
                    <button
                      type="submit"
                      disabled={submitting || fields.length === 0}
                      className="group inline-flex items-center gap-4 rounded-full bg-[#1D1C1A] px-6 py-4 text-sm font-semibold uppercase tracking-[0.13em] text-white transition-all duration-300 hover:bg-[#E76425] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? "Submitting..." : form.submitLabel || "Send an Enquiry"}

                      {submitting ? (
                        <FiLoader className="animate-spin text-base" />
                      ) : (
                        <FiArrowUpRight className="text-base transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      )}
                    </button>
                  </div>

                  {formStatus && (
                    <div
                      role="status"
                      className="rounded-lg border border-[#D6E8D8] bg-white p-4 text-sm leading-6 text-[#426B49]"
                    >
                      {formStatus}
                    </div>
                  )}

                  {formError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-lg border border-[#E5D2CE] bg-white p-4 text-sm leading-6 text-[#A44736]"
                    >
                      <FiAlertCircle className="mt-1 shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                </form>
              )}

            </div>
          </Reveal>

        </div>
      </section>

      {/* ================================== */}
      {/* OPTIONAL MAP */}
      {/* ================================== */}

      {mapUrl && (
        <section className="px-4 pb-16 md:px-5 md:pb-20">
          <Reveal>
            <div className="mx-auto max-w-[1600px] overflow-hidden rounded-[18px] border border-[#EAE7E2]">
              <iframe
                src={mapUrl}
                title="Property Treat Canada Location"
                width="100%"
                height="420"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[300px] w-full grayscale-[0.5] md:h-[420px]"
                allowFullScreen
              />
            </div>
          </Reveal>
        </section>
      )}

      {/* ================================== */}
      {/* TESTIMONIALS */}
      {/* ================================== */}

      <Testimonials
        title="Trusted for Better Property Solutions"
        subtitle="CUSTOMER FEEDBACK"
        background="light"
      />

    </main>
  );
}






// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { motion } from "framer-motion";
// import {
//   FiArrowUpRight,
//   FiPhone,
//   FiMail,
//   FiMapPin,
//   FiInstagram,
//   FiFacebook,
//   FiLinkedin,
//   FiCheck,
// } from "react-icons/fi";
// import Testimonials from "@/components/common/Testimonials";

// // ==========================================
// // CONTACT PAGE CONFIGURATION
// // Edit these values whenever required.
// // ==========================================

// const contactDetails = {
//   phone: "", // Add business phone number
//   email: "", // Add business email
//   location: "Serving Residential & Commercial Properties",
//   workingHours: "Contact us for availability",
// };

// // Add or remove fields here.
// // Supported types: text, email, tel, select, textarea

// const contactFields = [
//   {
//     name: "name",
//     label: "Full Name",
//     type: "text",
//     placeholder: "Your name",
//     required: true,
//   },
//   {
//     name: "email",
//     label: "Email Address",
//     type: "email",
//     placeholder: "Your email address",
//     required: true,
//   },
//   {
//     name: "phone",
//     label: "Phone Number",
//     type: "tel",
//     placeholder: "Your phone number",
//     required: false,
//   },
//   {
//     name: "service",
//     label: "Service Interested In",
//     type: "select",
//     placeholder: "Select a service",
//     required: false,
//     options: [
//       "Smart Security & Access",
//       "Window Films & Glass Protection",
//       "Surface Protection / PPF",
//       "Wraps & Surface Customization",
//       "Signs, Stickers & Decals",
//       "Blinds & Window Coverings",
//       "Smart Lighting",
//       "Audio & Entertainment",
//       "Smart Home & Connectivity",
//       "Property Care",
//       "Commercial Property Solutions",
//       "Other",
//     ],
//   },
//   {
//     name: "subject",
//     label: "Subject",
//     type: "text",
//     placeholder: "What is your enquiry about?",
//     required: true,
//   },
//   {
//     name: "message",
//     label: "Message",
//     type: "textarea",
//     placeholder: "Tell us a little about your project...",
//     required: true,
//   },
// ];

// // Add your Google Maps embed URL when the address is finalized.
// // Keep empty to hide the map section for now.
// const mapEmbedUrl = "";

// // Add social URLs when available.
// const socialLinks = [
//   // { name: "Instagram", href: "https://instagram.com/yourprofile", icon: FiInstagram },
//   // { name: "Facebook", href: "https://facebook.com/yourprofile", icon: FiFacebook },
//   // { name: "LinkedIn", href: "https://linkedin.com/company/yourprofile", icon: FiLinkedin },
// ];

// // ==========================================
// // ANIMATION
// // ==========================================

// const Reveal = ({ children, delay = 0, className = "" }) => (
//   <motion.div
//     initial={{ opacity: 0, y: 22 }}
//     whileInView={{ opacity: 1, y: 0 }}
//     viewport={{ once: true, amount: 0.12 }}
//     transition={{
//       duration: 0.7,
//       delay,
//       ease: [0.22, 1, 0.36, 1],
//     }}
//     className={className}
//   >
//     {children}
//   </motion.div>
// );

// // ==========================================
// // CONTACT FIELD COMPONENT
// // ==========================================

// function ContactField({ field }) {
//   const commonClasses =
//     "w-full border-b border-[#DCD9D3] bg-transparent px-0 py-3 text-sm text-[#242321] outline-none transition-colors placeholder:text-[#A19D96] focus:border-[#E76425]";

//   return (
//     <div className="w-full">
//       {field.type === "textarea" ? (
//         <textarea
//           name={field.name}
//           placeholder={field.placeholder || field.label}
//           required={field.required}
//           rows={4}
//           className={`${commonClasses} resize-none`}
//         />
//       ) : field.type === "select" ? (
//         <select
//           name={field.name}
//           required={field.required}
//           defaultValue=""
//           className={`${commonClasses} cursor-pointer`}
//         >
//           <option value="" disabled>
//             {field.placeholder || `Select ${field.label}`}
//           </option>

//           {(field.options || []).map((option) => (
//             <option key={option} value={option}>
//               {option}
//             </option>
//           ))}
//         </select>
//       ) : (
//         <input
//           type={field.type || "text"}
//           name={field.name}
//           placeholder={field.placeholder || field.label}
//           required={field.required}
//           className={commonClasses}
//         />
//       )}
//     </div>
//   );
// }

// // ==========================================
// // MAIN CONTACT PAGE
// // ==========================================

// export default function ContactPage() {
//   const [formStatus, setFormStatus] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // API integration can be added here later.
//     // No enquiry is sent until a backend is connected.

//     setFormStatus(
//       "Your details have been entered successfully. Our enquiry form is not connected to a submission service yet."
//     );

//     e.target.reset();
//   };

//   return (
//     <main className="overflow-hidden bg-white text-[#1D1C1A]">

//       {/* ================================== */}
//       {/* PAGE BANNER */}
//       {/* ================================== */}

//       <section className="px-3 pb-4 pt-28 md:px-5 md:pt-32">
//         <Reveal>
//           <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[18px] bg-[#262321]">

//             <div className="relative h-[260px] sm:h-[320px] md:h-[390px]">

//               <img
//                 src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85"
//                 alt="Property Treat Canada contact"
//                 className="absolute inset-0 h-full w-full object-cover"
//               />

//               <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-black/10" />

//               <div className="absolute inset-0 flex flex-col justify-center px-7 sm:px-12 md:px-16">

//                 <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
//                   PROPERTY TREAT CANADA
//                 </p>

//                 <h1 className="text-4xl font-medium tracking-[-0.05em] text-white sm:text-5xl md:text-6xl">
//                   Contact <span className="text-[#F08A7D]">Us.</span>
//                 </h1>

//                 <p className="mt-4 max-w-md text-sm leading-6 text-white/75 md:text-sm">
//                   Have a property project in mind? Let's talk about the
//                   right solutions for your space.
//                 </p>

//               </div>

//               {/* Decorative side text */}
//               <div className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 rotate-90 text-[48px] font-medium tracking-[-0.06em] text-white/20 lg:block">
//                 CONNECT
//               </div>

//               {/* Breadcrumb */}
//               <div className="absolute bottom-0 right-5 rounded-t-xl bg-white px-6 py-3 sm:right-10">
//                 <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em]">
//                   <Link href="/" className="text-[#89847E] hover:text-[#E76425]">
//                     Home
//                   </Link>
//                   <span className="text-[#E76425]">/</span>
//                   <span className="text-[#1D1C1A]">Contact</span>
//                 </div>
//               </div>

//             </div>
//           </div>
//         </Reveal>
//       </section>

//       {/* ================================== */}
//       {/* CONTACT INFORMATION + FORM */}
//       {/* ================================== */}

//       <section className="px-5 py-16 md:px-10 md:py-24 lg:px-16 xl:px-24">
//         <div className="mx-auto grid max-w-[1450px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

//           {/* LEFT CONTENT */}
//           <Reveal>
//             <div className="flex h-full flex-col justify-center">

//               <p className="mb-5 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#E76425]">
//                 <span className="h-px w-7 bg-[#E76425]" />
//                 GET IN TOUCH
//               </p>

//               <h2 className="max-w-lg text-3xl font-medium leading-[1.14] tracking-[-0.045em] sm:text-4xl md:text-5xl">
//                 Let's make your property work better for you.
//               </h2>

//               <p className="mt-6 max-w-md text-sm leading-7 text-[#77716C] md:text-sm">
//                 From smart security and automation to window films,
//                 custom finishes, lighting and property care, we're here
//                 to help you explore the possibilities.
//               </p>

//               <p className="mt-4 max-w-md text-sm leading-7 text-[#77716C]">
//                 Tell us what you have in mind. Whether it's a small
//                 installation or a complete property improvement project,
//                 we'd love to hear from you.
//               </p>

//               {/* CONTACT DETAILS */}
//               <div className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2">

//                 {/* Phone */}
//                 <div>
//                   <div className="mb-4 flex items-center gap-3">
//                     <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8EEEC] text-[#E76425]">
//                       <FiPhone />
//                     </span>

//                     <h3 className="text-sm font-semibold">
//                       Call Us
//                     </h3>
//                   </div>

//                   {contactDetails.phone ? (
//                     <a
//                       href={`tel:${contactDetails.phone.replace(/\s/g, "")}`}
//                       className="text-sm text-[#77716C] transition-colors hover:text-[#E76425]"
//                     >
//                       {contactDetails.phone}
//                     </a>
//                   ) : (
//                     <p className="text-sm text-[#A19D96]">
//                       Phone details coming soon
//                     </p>
//                   )}
//                 </div>

//                 {/* Location */}
//                 <div>
//                   <div className="mb-4 flex items-center gap-3">
//                     <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8EEEC] text-[#E76425]">
//                       <FiMapPin />
//                     </span>

//                     <h3 className="text-sm font-semibold">
//                       Our Service Area
//                     </h3>
//                   </div>

//                   <p className="max-w-[220px] text-sm leading-6 text-[#77716C]">
//                     {contactDetails.location}
//                   </p>
//                 </div>

//                 {/* Email */}
//                 <div>
//                   <div className="mb-4 flex items-center gap-3">
//                     <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8EEEC] text-[#E76425]">
//                       <FiMail />
//                     </span>

//                     <h3 className="text-sm font-semibold">
//                       Email
//                     </h3>
//                   </div>

//                   {contactDetails.email ? (
//                     <a
//                       href={`mailto:${contactDetails.email}`}
//                       className="break-all text-sm text-[#77716C] transition-colors hover:text-[#E76425]"
//                     >
//                       {contactDetails.email}
//                     </a>
//                   ) : (
//                     <p className="text-sm text-[#A19D96]">
//                       Email details coming soon
//                     </p>
//                   )}
//                 </div>

//                 {/* Availability */}
//                 <div>
//                   <div className="mb-4 flex items-center gap-3">
//                     <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8EEEC] text-[#E76425]">
//                       <FiCheck />
//                     </span>

//                     <h3 className="text-sm font-semibold">
//                       Availability
//                     </h3>
//                   </div>

//                   <p className="text-sm text-[#77716C]">
//                     {contactDetails.workingHours}
//                   </p>
//                 </div>

//               </div>

//               {/* SOCIAL LINKS */}
//               {socialLinks.length > 0 && (
//                 <div className="mt-10 border-t border-[#EAE7E2] pt-7">
//                   <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#77716C]">
//                     Follow Property Treat
//                   </p>

//                   <div className="flex gap-3">
//                     {socialLinks.map((social) => {
//                       const Icon = social.icon;

//                       return (
//                         <a
//                           key={social.name}
//                           href={social.href}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                           aria-label={social.name}
//                           className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE7E2] text-[#5E5A55] transition-all hover:border-[#E76425] hover:bg-[#E76425] hover:text-white"
//                         >
//                           <Icon size={14} />
//                         </a>
//                       );
//                     })}
//                   </div>
//                 </div>
//               )}

//             </div>
//           </Reveal>

//           {/* RIGHT FORM */}
//           <Reveal delay={0.15}>
//             <div className="rounded-[20px] bg-[#F5F5F4] p-6 sm:p-9 md:p-12">

//               <div className="mb-8">
//                 <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#E76425]">
//                   SEND AN ENQUIRY
//                 </p>

//                 <h3 className="text-2xl font-medium tracking-[-0.04em] md:text-3xl">
//                   Get in Touch
//                 </h3>

//                 <p className="mt-3 max-w-sm text-sm leading-6 text-[#858078]">
//                   Share your goals and tell us a little about your
//                   property project. We'll be happy to hear from you.
//                 </p>
//               </div>

//               <form onSubmit={handleSubmit} className="space-y-5">

//                 {contactFields.map((field) => (
//                   <ContactField key={field.name} field={field} />
//                 ))}

//                 <div className="pt-3">
//                   <button
//                     type="submit"
//                     className="group inline-flex items-center gap-4 rounded-full bg-[#1D1C1A] px-6 py-4 text-sm font-semibold uppercase tracking-[0.13em] text-white transition-all duration-300 hover:bg-[#E76425]"
//                   >
//                     Send an Enquiry

//                     <FiArrowUpRight className="text-base transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
//                   </button>
//                 </div>

//                 {formStatus && (
//                   <div
//                     role="status"
//                     className="rounded-lg border border-[#E5D2CE] bg-white p-4 text-sm leading-6 text-[#6E514B]"
//                   >
//                     {formStatus}
//                   </div>
//                 )}

//               </form>

//             </div>
//           </Reveal>

//         </div>
//       </section>

//       {/* ================================== */}
//       {/* MAP SECTION - OPTIONAL */}
//       {/* ================================== */}

//       {mapEmbedUrl && (
//         <section className="px-4 pb-16 md:px-5 md:pb-20">
//           <Reveal>
//             <div className="mx-auto max-w-[1600px] overflow-hidden rounded-[18px] border border-[#EAE7E2]">
//               <iframe
//                 src={mapEmbedUrl}
//                 title="Property Treat Canada Location"
//                 width="100%"
//                 height="420"
//                 loading="lazy"
//                 referrerPolicy="no-referrer-when-downgrade"
//                 className="h-[300px] w-full grayscale-[0.5] md:h-[420px]"
//                 allowFullScreen
//               />
//             </div>
//           </Reveal>
//         </section>
//       )}

// <Testimonials
//   title="Trusted for Better Property Solutions"
//   subtitle="CUSTOMER FEEDBACK"
//   background="light"
// />
//     </main>
//   );
// }
