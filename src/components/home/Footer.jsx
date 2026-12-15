
"use client";

import Link from "next/link";
import Image from "next/image";
import {
  FiArrowUpRight,
  FiInstagram,
  FiFacebook,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";

import { useSiteData } from "@/context/SiteDataContext";

const SOCIAL_ICONS = {
  instagram: FiInstagram,
  facebook: FiFacebook,
  linkedin: FiLinkedin,
};

const DEFAULT_FOOTER = {
  logo: "/logo-cream.png",
  backgroundImage: "/images/hero-1.webp",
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
  copyright:
    "Property Treat Canada. All rights reserved.",
  showBackToTop: true,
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
if (settings.enabled === false) {
  return null;
}
  return (
    <footer
      className="relative isolate overflow-hidden text-[#F4F2ED]"
      aria-label="Property Treat Footer"
    >
      {/* Background */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url("${settings.backgroundImage || DEFAULT_FOOTER.backgroundImage}")`,
        }}
      />

      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#991c13] via-[#75130c] to-[#a7271e]" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#5B2723]/40 via-transparent to-[#5B2723]/40" />

      <div className="relative z-10 mx-auto max-w-[1500px] px-5 pb-16 pt-20 sm:px-8 md:px-12 md:pb-20 md:pt-28">
        <div className="grid gap-12 border-b border-white/15 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-16">

          {/* Brand */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              aria-label="Property Treat home"
              className="inline-block"
            >
              <Image
                src={settings.logo || DEFAULT_FOOTER.logo}
                alt="Property Treat Canada"
                width={220}
                height={70}
                priority
                unoptimized
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/70">
              {settings.brandDescription}
            </p>

            {settings.tagline?.length > 0 && (
              <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-white/85">
                {settings.tagline.map((item, index) => (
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
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white/75 backdrop-blur-sm transition duration-300 hover:border-[#C6382B] hover:bg-[#C6382B] hover:text-white"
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
                  <FiMapPin className="mt-1 shrink-0 text-[#ebb7b2]" size={17} />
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
                  <FiPhone className="mt-1 shrink-0 text-[#ebb7b2]" size={17} />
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
                  <FiMail className="mt-1 shrink-0 text-[#ebb7b2]" size={17} />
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

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-5 pt-8 text-xs text-white/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {settings.copyright}
          </p>

          {settings.showBackToTop !== false && (
            <button
              type="button"
              className="transition hover:text-white"
              onClick={() => {
                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
            >
              Back to top ↑
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
