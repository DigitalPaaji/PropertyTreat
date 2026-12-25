
"use client";

import Link from "next/link";
import {
  FiArrowUpRight,
  FiInstagram,
  FiFacebook,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import Logo from "@/components/common/Logo";
import { useSiteData } from "@/context/SiteDataContext";

const SOCIAL_ICONS = {
  instagram: FiInstagram,
  facebook: FiFacebook,
  linkedin: FiLinkedin,
};

const DEFAULT_FOOTER = {
  brandDescription:
    "Smart Property Solutions for residential and commercial spaces. We bring protection, security, style and automation together under one roof.",

  tagline: ["Protect", "Secure", "Style", "Automate"],

  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  contact: {
    location: "Canada",
    phone: "",
    email: "",
  },

  socialLinks: [],
  enabled: true,
};

export default function Footer() {
  const {
    services,
    servicesLoading,
    servicesError,
    footer,
  } = useSiteData();

  const settings = {
    ...DEFAULT_FOOTER,
    ...(footer || {}),
    contact: {
      ...DEFAULT_FOOTER.contact,
      ...(footer?.contact || {}),
    },
  };

  if (settings.enabled === false) {
    return null;
  }

  const serviceList = Array.isArray(services)
    ? services
        .filter(
          (service) =>
            service &&
            service.enabled !== false &&
            service.slug &&
            service.title
        )
        .sort((a, b) => (a.order || 0) - (b.order || 0))
    : [];

  const quickLinks = Array.isArray(settings.quickLinks)
    ? settings.quickLinks.filter(
        (link) =>
          link.enabled !== false &&
          link.label &&
          link.href
      )
    : [];

  const socialLinks = Array.isArray(settings.socialLinks)
    ? settings.socialLinks.filter(
        (link) =>
          link.enabled !== false &&
          link.url &&
          link.platform
      )
    : [];

  const tagline = Array.isArray(settings.tagline)
    ? settings.tagline.filter(Boolean)
    : [];

  return (
    <footer
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#b34410] via-[#8a3914] to-[#793313] text-[#F4F2ED]"
      aria-label="Property Treat Footer"
    >
      {/* Decorative overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#5B2723]/40 via-transparent to-[#5B2723]/40" />

      <div className="relative z-10 mx-auto max-w-[1500px] px-5 py-16 sm:px-8 md:px-12 md:py-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">

          {/* Brand */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="Property Treat home"
              className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-white"
            >
              <Logo className="h-9 w-auto md:h-12" cream={true} />
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/70">
              {settings.brandDescription}
            </p>

            {tagline.length > 0 && (
              <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-white/85">
                {tagline.map((item, index) => (
                  <span key={`${item}-${index}`}>
                    {index > 0 && (
                      <span className="text-[#ebb7b2]"> · </span>
                    )}
                    {item}
                  </span>
                ))}
              </p>
            )}

            {socialLinks.length > 0 && (
              <div className="mt-7 flex gap-3">
                {socialLinks.map((social, index) => {
                  const Icon =
                    SOCIAL_ICONS[social.platform?.toLowerCase()] ||
                    FiArrowUpRight;

                  return (
                    <a
                      key={social._id || `${social.platform}-${index}`}
                      href={social.url}
                      aria-label={social.label || social.platform}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white/75 backdrop-blur-sm transition duration-300 hover:border-[#E76425] hover:bg-[#E76425] hover:text-white"
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="mb-6 text-[10px] font-bold uppercase tracking-[0.25em] text-white">
              EXPLORE
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link, index) => (
                <li key={link._id || `${link.href}-${index}`}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-white"
                  >
                    {link.label}

                    <FiArrowUpRight className="opacity-0 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="mb-6 text-[10px] font-bold uppercase tracking-[0.25em] text-white">
              OUR SERVICES
            </h3>

            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {servicesLoading ? (
                <li className="text-sm text-white/60">
                  Loading services...
                </li>
              ) : servicesError ? (
                <li className="text-sm text-white/60">
                  Services are currently unavailable.
                </li>
              ) : serviceList.length > 0 ? (
                serviceList.map((service) => (
                  <li key={service._id || service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="group flex items-start gap-2 text-sm leading-5 text-white/65 transition hover:text-white"
                    >
                      <FiArrowUpRight className="mt-0.5 shrink-0 text-[#ebb7b2]" />
                      {service.title}
                    </Link>
                  </li>
                ))
              ) : (
                <li className="text-sm text-white/60">
                  No services available.
                </li>
              )}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="mb-6 text-[10px] font-bold uppercase tracking-[0.25em] text-white">
              GET IN TOUCH
            </h3>

            <div className="space-y-6">
              {settings.contact.location && (
                <div className="flex gap-3">
                  <FiMapPin
                    className="mt-1 shrink-0 text-[#ebb7b2]"
                    size={17}
                  />

                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-white/50">
                      LOCATION
                    </p>

                    <p className="mt-2 text-sm text-white/80">
                      {settings.contact.location}
                    </p>
                  </div>
                </div>
              )}

              {settings.contact.phone && (
                <div className="flex gap-3">
                  <FiPhone
                    className="mt-1 shrink-0 text-[#ebb7b2]"
                    size={17}
                  />

                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-white/50">
                      CALL US
                    </p>

                    <a
                      href={`tel:${settings.contact.phone.replace(/[^\d+]/g, "")}`}
                      className="mt-2 block text-sm text-white/80 transition hover:text-white"
                    >
                      {settings.contact.phone}
                    </a>
                  </div>
                </div>
              )}

              {settings.contact.email && (
                <div className="flex gap-3">
                  <FiMail
                    className="mt-1 shrink-0 text-[#ebb7b2]"
                    size={17}
                  />

                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-white/50">
                      EMAIL
                    </p>

                    <a
                      href={`mailto:${settings.contact.email}`}
                      className="mt-2 block break-all text-sm text-white/80 transition hover:text-white"
                    >
                      {settings.contact.email}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Credit */}
<div className="relative z-10 border-t border-white/15">
  <div className="mx-auto flex max-w-[1500px] flex-col items-center justify-center gap-2 px-5 py-5 text-center sm:px-8 md:px-12">
    <p className="text-xs text-white/60">
      Designed & Developed by{" "}
      <a
        href="https://digitalpaaji.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-white transition-colors duration-300 hover:text-[#ebb7b2]"
      >
        Digital Paaji
      </a>.{"  "}
      All Rights Reserved.
    </p>
  </div>
</div>
    </footer>
  );
}
