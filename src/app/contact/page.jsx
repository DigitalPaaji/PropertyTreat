
"use client";

import { useState } from "react";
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
} from "react-icons/fi";
import Testimonials from "@/components/common/Testimonials";

// ==========================================
// CONTACT PAGE CONFIGURATION
// Edit these values whenever required.
// ==========================================

const contactDetails = {
  phone: "", // Add business phone number
  email: "", // Add business email
  location: "Serving Residential & Commercial Properties",
  workingHours: "Contact us for availability",
};

// Add or remove fields here.
// Supported types: text, email, tel, select, textarea

const contactFields = [
  {
    name: "name",
    label: "Full Name",
    type: "text",
    placeholder: "Your name",
    required: true,
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    placeholder: "Your email address",
    required: true,
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    placeholder: "Your phone number",
    required: false,
  },
  {
    name: "service",
    label: "Service Interested In",
    type: "select",
    placeholder: "Select a service",
    required: false,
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
  },
  {
    name: "subject",
    label: "Subject",
    type: "text",
    placeholder: "What is your enquiry about?",
    required: true,
  },
  {
    name: "message",
    label: "Message",
    type: "textarea",
    placeholder: "Tell us a little about your project...",
    required: true,
  },
];

// Add your Google Maps embed URL when the address is finalized.
// Keep empty to hide the map section for now.
const mapEmbedUrl = "";

// Add social URLs when available.
const socialLinks = [
  // { name: "Instagram", href: "https://instagram.com/yourprofile", icon: FiInstagram },
  // { name: "Facebook", href: "https://facebook.com/yourprofile", icon: FiFacebook },
  // { name: "LinkedIn", href: "https://linkedin.com/company/yourprofile", icon: FiLinkedin },
];

// ==========================================
// ANIMATION
// ==========================================

const Reveal = ({ children, delay = 0, className = "" }) => (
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
// CONTACT FIELD COMPONENT
// ==========================================

function ContactField({ field }) {
  const commonClasses =
    "w-full border-b border-[#DCD9D3] bg-transparent px-0 py-3 text-sm text-[#242321] outline-none transition-colors placeholder:text-[#A19D96] focus:border-[#C6382B]";

  return (
    <div className="w-full">
      {field.type === "textarea" ? (
        <textarea
          name={field.name}
          placeholder={field.placeholder || field.label}
          required={field.required}
          rows={4}
          className={`${commonClasses} resize-none`}
        />
      ) : field.type === "select" ? (
        <select
          name={field.name}
          required={field.required}
          defaultValue=""
          className={`${commonClasses} cursor-pointer`}
        >
          <option value="" disabled>
            {field.placeholder || `Select ${field.label}`}
          </option>

          {(field.options || []).map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={field.type || "text"}
          name={field.name}
          placeholder={field.placeholder || field.label}
          required={field.required}
          className={commonClasses}
        />
      )}
    </div>
  );
}

// ==========================================
// MAIN CONTACT PAGE
// ==========================================

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // API integration can be added here later.
    // No enquiry is sent until a backend is connected.

    setFormStatus(
      "Your details have been entered successfully. Our enquiry form is not connected to a submission service yet."
    );

    e.target.reset();
  };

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
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85"
                alt="Property Treat Canada contact"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-black/10" />

              <div className="absolute inset-0 flex flex-col justify-center px-7 sm:px-12 md:px-16">

                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-white/70">
                  PROPERTY TREAT CANADA
                </p>

                <h1 className="text-4xl font-medium tracking-[-0.05em] text-white sm:text-5xl md:text-6xl">
                  Contact <span className="text-[#F08A7D]">Us.</span>
                </h1>

                <p className="mt-4 max-w-md text-sm leading-6 text-white/75 md:text-sm">
                  Have a property project in mind? Let's talk about the
                  right solutions for your space.
                </p>

              </div>

              {/* Decorative side text */}
              <div className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 rotate-90 text-[48px] font-medium tracking-[-0.06em] text-white/20 lg:block">
                CONNECT
              </div>

              {/* Breadcrumb */}
              <div className="absolute bottom-0 right-5 rounded-t-xl bg-white px-6 py-3 sm:right-10">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em]">
                  <Link href="/" className="text-[#89847E] hover:text-[#C6382B]">
                    Home
                  </Link>
                  <span className="text-[#C6382B]">/</span>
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

              <p className="mb-5 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#C6382B]">
                <span className="h-px w-7 bg-[#C6382B]" />
                GET IN TOUCH
              </p>

              <h2 className="max-w-lg text-3xl font-medium leading-[1.14] tracking-[-0.045em] sm:text-4xl md:text-5xl">
                Let's make your property work better for you.
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-[#77716C] md:text-sm">
                From smart security and automation to window films,
                custom finishes, lighting and property care, we're here
                to help you explore the possibilities.
              </p>

              <p className="mt-4 max-w-md text-sm leading-7 text-[#77716C]">
                Tell us what you have in mind. Whether it's a small
                installation or a complete property improvement project,
                we'd love to hear from you.
              </p>

              {/* CONTACT DETAILS */}
              <div className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2">

                {/* Phone */}
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8EEEC] text-[#C6382B]">
                      <FiPhone />
                    </span>

                    <h3 className="text-sm font-semibold">
                      Call Us
                    </h3>
                  </div>

                  {contactDetails.phone ? (
                    <a
                      href={`tel:${contactDetails.phone.replace(/\s/g, "")}`}
                      className="text-sm text-[#77716C] transition-colors hover:text-[#C6382B]"
                    >
                      {contactDetails.phone}
                    </a>
                  ) : (
                    <p className="text-sm text-[#A19D96]">
                      Phone details coming soon
                    </p>
                  )}
                </div>

                {/* Location */}
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8EEEC] text-[#C6382B]">
                      <FiMapPin />
                    </span>

                    <h3 className="text-sm font-semibold">
                      Our Service Area
                    </h3>
                  </div>

                  <p className="max-w-[220px] text-sm leading-6 text-[#77716C]">
                    {contactDetails.location}
                  </p>
                </div>

                {/* Email */}
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8EEEC] text-[#C6382B]">
                      <FiMail />
                    </span>

                    <h3 className="text-sm font-semibold">
                      Email
                    </h3>
                  </div>

                  {contactDetails.email ? (
                    <a
                      href={`mailto:${contactDetails.email}`}
                      className="break-all text-sm text-[#77716C] transition-colors hover:text-[#C6382B]"
                    >
                      {contactDetails.email}
                    </a>
                  ) : (
                    <p className="text-sm text-[#A19D96]">
                      Email details coming soon
                    </p>
                  )}
                </div>

                {/* Availability */}
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F8EEEC] text-[#C6382B]">
                      <FiCheck />
                    </span>

                    <h3 className="text-sm font-semibold">
                      Availability
                    </h3>
                  </div>

                  <p className="text-sm text-[#77716C]">
                    {contactDetails.workingHours}
                  </p>
                </div>

              </div>

              {/* SOCIAL LINKS */}
              {socialLinks.length > 0 && (
                <div className="mt-10 border-t border-[#EAE7E2] pt-7">
                  <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#77716C]">
                    Follow Property Treat
                  </p>

                  <div className="flex gap-3">
                    {socialLinks.map((social) => {
                      const Icon = social.icon;

                      return (
                        <a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.name}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EAE7E2] text-[#5E5A55] transition-all hover:border-[#C6382B] hover:bg-[#C6382B] hover:text-white"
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
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6382B]">
                  SEND AN ENQUIRY
                </p>

                <h3 className="text-2xl font-medium tracking-[-0.04em] md:text-3xl">
                  Get in Touch
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-6 text-[#858078]">
                  Share your goals and tell us a little about your
                  property project. We'll be happy to hear from you.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                {contactFields.map((field) => (
                  <ContactField key={field.name} field={field} />
                ))}

                <div className="pt-3">
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-4 rounded-full bg-[#1D1C1A] px-6 py-4 text-sm font-semibold uppercase tracking-[0.13em] text-white transition-all duration-300 hover:bg-[#C6382B]"
                  >
                    Send an Enquiry

                    <FiArrowUpRight className="text-base transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </button>
                </div>

                {formStatus && (
                  <div
                    role="status"
                    className="rounded-lg border border-[#E5D2CE] bg-white p-4 text-sm leading-6 text-[#6E514B]"
                  >
                    {formStatus}
                  </div>
                )}

              </form>

            </div>
          </Reveal>

        </div>
      </section>

      {/* ================================== */}
      {/* MAP SECTION - OPTIONAL */}
      {/* ================================== */}

      {mapEmbedUrl && (
        <section className="px-4 pb-16 md:px-5 md:pb-20">
          <Reveal>
            <div className="mx-auto max-w-[1600px] overflow-hidden rounded-[18px] border border-[#EAE7E2]">
              <iframe
                src={mapEmbedUrl}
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

<Testimonials
  title="Trusted for Better Property Solutions"
  subtitle="CUSTOMER FEEDBACK"
  background="light"
/>
    </main>
  );
}
