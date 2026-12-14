
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown, FiArrowUpRight } from "react-icons/fi";
import { navLinks } from "@/data/navigation";
import Logo from "@/components/common/Logo";


const services = [
  {
    title: "Smart Security & Access",
    href: "/services/smart-security-access",
    items: "CCTV Cameras · Video Doorbells · Smart Locks · Alarm Systems · Sensors",
  },
  {
    title: "Window Films & Glass Protection",
    href: "/services/window-films",
    items: "Security Films · Privacy Films · Solar Films · Frosted Films · UV Protection",
  },
  {
    title: "Surface Protection / PPF",
    href: "/services/surface-protection",
    items: "Countertop PPF · Kitchen Protection · Marble & Quartz · Appliance Protection",
  },
  {
    title: "Wraps & Surface Customization",
    href: "/services/wraps-customization",
    items: "Kitchen Wraps · Countertop Wraps · Appliance Wraps · Wall Wraps · Office Wraps",
  },
  {
    title: "Signs, Stickers & Decals",
    href: "/services/signs-graphics",
    items: "Business Signs · Window Graphics · Wall Decals · Custom Stickers · Signage",
  },
  {
    title: "Blinds & Window Coverings",
    href: "/services/blinds-window-coverings",
    items: "Roller Blinds · Zebra Blinds · Blackout Blinds · Motorized Blinds · Smart Shades",
  },
  {
    title: "Smart Lighting",
    href: "/services/smart-lighting",
    items: "LED Lighting · Ambient Lighting · Accent Lighting · Smart Switches · Motion Lighting",
  },
  {
    title: "Audio & Entertainment",
    href: "/services/audio-entertainment",
    items: "Ceiling Speakers · Multi-Room Audio · TV Mounting · Home Theatre · Cable Management",
  },
  {
    title: "Smart Home & Connectivity",
    href: "/services/smart-home",
    items: "Mesh Wi-Fi · Smart Thermostats · Device Integration · Smart Garage · Networking",
  },
  {
    title: "Property Care",
    href: "/services/property-care",
    items: "Residential Cleaning · Commercial Cleaning · Storefront Glass · Window Maintenance",
  },
  {
    title: "Commercial Property Solutions",
    href: "/services/commercial-solutions",
    items: "Office Branding · Commercial Security · Privacy Films · Signage · Lighting",
  },
];


export default function Navbar() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  // Keep desktop and mobile dropdown states separate
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    let raf = 0;

    const check = () => {
      raf = 0;
      setScrolled(window.scrollY > window.innerHeight * 0.6);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };

    check();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  useEffect(() => {
    setOpen(false);
    setDesktopServicesOpen(false);
    setMobileServicesOpen(false);
    setHover(null);
  }, [pathname]);

  const pill = pathname !== "/" || scrolled;

  const isActive = (href) => {
    if (href.includes("#")) return false;
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  };

  const isProducts = (label) =>
    label.toLowerCase().includes("product") ||
    label.toLowerCase().includes("service");

  const closeMobileMenu = () => {
    setOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header className="absolute left-3 top-3 z-50 md:left-5 md:top-5">
      <nav
        aria-label="Primary"
        onMouseLeave={() => {
          setHover(null);
          setDesktopServicesOpen(false);
        }}
        className={`notch notch-tl relative transition-all duration-500 ${
          pill
            ? "rounded-full "
            : "rounded-br-[22px]"
        }`}
      >
        {/* Main Navigation */}
        <div
          className={`flex items-center gap-3 md:gap-5 ${
            pill
              ? "py-2 pl-4 pr-2 md:pl-5"
              : "py-3 pl-4 pr-3 md:py-3.5 md:pl-5 md:pr-5"
          }`}
        >
          <Link href="/" aria-label="Property Treat Canada home" onClick={closeMobileMenu}>
            <Logo className="h-6 w-auto md:h-7" />
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-0.5 md:flex">
            {navLinks.map((l) => {
              const active = isActive(l.href);
              const hasDropdown = isProducts(l.label);

              return (
                <li key={l.label} className="relative">
                  {hasDropdown ? (
                    <button
                      type="button"
                      onMouseEnter={() => {
                        setHover(l.label);
                        setDesktopServicesOpen(true);
                      }}
                      onClick={() =>
                        setDesktopServicesOpen((v) => !v)
                      }
                      aria-expanded={desktopServicesOpen}
                      aria-haspopup="true"
                      className={`relative z-10 flex items-center gap-1 px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                        desktopServicesOpen ||
                        hover === l.label ||
                        pathname.startsWith("/services")
                          ? "text-brand"
                          : "text-ink/75"
                      }`}
                    >
                      {l.label}
                      <FiChevronDown
                        className={`transition-transform duration-300 ${
                          desktopServicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  ) : (
                    <Link
                      href={l.href}
                      onMouseEnter={() => {
                        setHover(l.label);
                        setDesktopServicesOpen(false);
                      }}
                      className={`relative z-10 block px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                        active || hover === l.label
                          ? "text-brand"
                          : "text-ink/75"
                      }`}
                    >
                      {l.label}
                    </Link>
                  )}

                  {hover === l.label && (
                    <motion.span
                      layoutId="nav-hover"
                      className="absolute inset-0 rounded-full bg-brand/10"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                    />
                  )}

                  {active && !hasDropdown && (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-brand"
                    />
                  )}
                </li>
              );
            })}
          </ul>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-white md:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => {
              setOpen((v) => !v);
              setMobileServicesOpen(false);
            }}
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 h-0.5 w-4 bg-white transition ${
                  open ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-0.5 w-4 bg-white transition ${
                  open ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        {/* Desktop Mega Dropdown */}
        <AnimatePresence>
          {desktopServicesOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 top-full z-50 hidden w-[min(880px,calc(100vw-2.5rem))] overflow-hidden rounded-2xl border border-brand/10 bg-white p-6 shadow-[0_20px_70px_rgba(26,15,15,0.15)] md:block"
            >
              {/* Dropdown Header */}
              <div className="mb-5 flex items-end justify-between gap-5 border-b border-brand/10 pb-5">
                <div>
                  <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.22em] text-brand">
                    Property Treat Canada
                  </p>
                  <h3 className="text-xl font-semibold text-ink">
                    Everything Your Property Needs
                  </h3>
                  <p className="mt-1 text-xs text-ink/55">
                    Protect · Secure · Style · Automate
                  </p>
                </div>

                {/* <Link
                  href="/services"
                  className="flex shrink-0 items-center gap-1 text-xs font-semibold text-brand transition hover:text-brand-deep"
                >
                  View All Services <FiArrowUpRight />
                </Link> */}
              </div>

              {/* Service Categories */}
              <div className="grid grid-cols-3 gap-x-4 gap-y-2">
                {services.map((service) => (
                  <Link
                    key={service.title}
                    href={service.href}
                  className={`group rounded-xl p-3 transition-colors duration-300 ${
  pathname === service.href
    ? "bg-brand/10"
    : "hover:bg-paper"
}`}   >
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-ink transition group-hover:text-brand">
                        {service.title}
                      </h4>

                      <FiArrowUpRight className="shrink-0 text-sm text-brand opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </div>

                    <p className="text-xs leading-[1.8] text-ink/60">
                      {service.items}
                    </p>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 top-full z-50 mt-3 max-h-[calc(100dvh-6rem)] w-[calc(100vw-1.5rem)] max-w-[380px] overflow-y-auto overscroll-contain rounded-2xl border border-black/5 bg-white p-3 shadow-[0_20px_60px_rgba(0,0,0,0.18)] ring-1 ring-black/5 md:hidden"
            >
              <div className="space-y-1">
                {navLinks.map((l) => {
                  const hasDropdown = isProducts(l.label);
                  const active = isActive(l.href);

                  return (
                    <div key={l.label}>
                      {hasDropdown ? (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setMobileServicesOpen((v) => !v)
                            }
                            className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm font-semibold transition ${
                              mobileServicesOpen ||
                              pathname.startsWith("/services")
                                ? "bg-brand/10 text-brand"
                                : "text-ink hover:bg-paper"
                            }`}
                            aria-expanded={mobileServicesOpen}
                            aria-controls="mobile-services-dropdown"
                          >
                            <span>{l.label}</span>

                            <FiChevronDown
                              className={`shrink-0 transition-transform duration-300 ${
                                mobileServicesOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {mobileServicesOpen && (
                              <motion.div
                                id="mobile-services-dropdown"
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                className="overflow-hidden"
                              >
                                <div className="mx-2 mb-2 mt-1 rounded-xl bg-paper/80 p-2">
                               
                                  <div className="max-h-[42dvh] space-y-1 overflow-y-auto overscroll-contain">
                                    {services.map((service) => (
                                      <Link
                                        key={service.href}
                                        href={service.href}
                                        onClick={closeMobileMenu}
                                        className={`group flex items-center justify-between gap-3 rounded-lg px-3 py-3 text-[13px] font-medium transition ${
                                          pathname === service.href
                                            ? "bg-white text-brand"
                                            : "text-ink/75 hover:bg-white hover:text-brand"
                                        }`}
                                      >
                                        <span>{service.title}</span>
                                        <FiArrowUpRight className="shrink-0 text-brand opacity-50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </>
                      ) : (
                        <Link
                          href={l.href}
                          onClick={closeMobileMenu}
                          className={`block rounded-xl px-4 py-3.5 text-sm font-semibold transition ${
                            active
                              ? "bg-brand/10 text-brand"
                              : "text-ink/80 hover:bg-paper hover:text-brand"
                          }`}
                        >
                          {l.label}
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>

            
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
