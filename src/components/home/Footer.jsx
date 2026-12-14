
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
import Image from "next/image";
// import Logo from "@/components/common/Logo";
import { navLinks } from "@/data/navigation";

const services = [
  { title: "Smart Security & Access", href: "/services/smart-security-access" },
  { title: "Window Films & Glass Protection", href: "/services/window-films" },
  { title: "Surface Protection / PPF", href: "/services/surface-protection" },
  { title: "Wraps & Surface Customization", href: "/services/wraps-customization" },
  { title: "Signs, Stickers & Decals", href: "/services/signs-graphics" },
  { title: "Blinds & Window Coverings", href: "/services/blinds-window-coverings" },
  { title: "Smart Lighting", href: "/services/smart-lighting" },
  { title: "Audio & Entertainment", href: "/services/audio-entertainment" },
  { title: "Smart Home & Connectivity", href: "/services/smart-home" },
  { title: "Property Care", href: "/services/property-care" },
  { title: "Commercial Property Solutions", href: "/services/commercial-solutions" },
];

const quickLinks = navLinks.filter(
  (link) =>
    !link.label.toLowerCase().includes("product") &&
    !link.label.toLowerCase().includes("service")
);

const socialLinks = [
  { icon: FiInstagram, href: "#", label: "Instagram" },
  { icon: FiFacebook, href: "#", label: "Facebook" },
  { icon: FiLinkedin, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer
      className="relative isolate overflow-hidden text-[#F4F2ED]"
      aria-label="Property Treat Footer"
    >
{/* Background Image */}
<div
  className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: "url('/images/hero-1.webp')" }}
/>

{/* Dark Red Gradient Overlay */}
<div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#991c13] via-[#75130c] to-[#a7271e]" />

{/* Subtle Side Gradient */}
<div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#5B2723]/40 via-transparent to-[#5B2723]/40" />

      <div className="relative z-10 mx-auto max-w-[1500px] px-5 pt-20 pb-16 sm:px-8 md:px-12 md:pt-28 md:pb-20">
        {/* Footer Information */}
        <div className="grid gap-12 border-b border-white/15 py-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-16">

          {/* Brand */}
          <div className="lg:col-span-4">
    <Link href="/" aria-label="Property Treat home" className="inline-block">
  <Image
    src="/logo-cream.png"
    alt="Property Treat Canada"
    width={220}
    height={70}
    priority
    className="h-12 w-auto object-contain"
  />
</Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/70">
              Smart Property Solutions for residential and commercial
              spaces. We bring protection, security, style and automation
              together under one roof.
            </p>

            <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-white/85">
              Protect <span className="text-[#ebb7b2]">·</span> Secure
              <span className="text-[#ebb7b2]"> ·</span> Style
              <span className="text-[#ebb7b2]"> ·</span> Automate
            </p>

            <div className="mt-7 flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/5 text-white/75 backdrop-blur-sm transition duration-300 hover:border-[#C6382B] hover:bg-[#C6382B] hover:text-white"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="mb-6 text-[10px] font-bold uppercase tracking-[0.25em] text-white">
              EXPLORE
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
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
              {services.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="group flex items-start gap-2 text-sm leading-5 text-white/65 transition hover:text-white"
                  >
                    <span className="text-[#ebb7b2]">↗</span>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="mb-6 text-[10px] font-bold uppercase tracking-[0.25em] text-white">
              GET IN TOUCH
            </h3>

            <div className="space-y-6">
              <div className="flex gap-3">
                <FiMapPin className="mt-1 shrink-0 text-[#ebb7b2]" size={17} />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-white/50">
                    LOCATION
                  </p>
                  <p className="mt-2 text-sm text-white/80">Canada</p>
                </div>
              </div>

              <div className="flex gap-3">
                <FiPhone className="mt-1 shrink-0 text-[#ebb7b2]" size={17} />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-white/50">
                    CALL US
                  </p>
                  <a
                    href="tel:+10000000000"
                    className="mt-2 block text-sm text-white/80 transition hover:text-white"
                  >
                    Add your phone number
                  </a>
                </div>
              </div>

              <div className="flex gap-3">
                <FiMail className="mt-1 shrink-0 text-[#ebb7b2]" size={17} />
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-white/50">
                    EMAIL
                  </p>
                  <a
                    href="mailto:info@yourdomain.com"
                    className="mt-2 block break-all text-sm text-white/80 transition hover:text-white"
                  >
                    Add your email address
                  </a>
                </div>
              </div>
            </div>

           
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-5 pt-8 text-xs text-white/55 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Property Treat Canada. All rights reserved.
          </p>

    

          <button
            type="button"
            className="transition hover:text-white"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
