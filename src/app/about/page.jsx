




"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { api } from "@/lib/api";
import {
  FiArrowUpRight,
  FiShield,
  FiLayers,
  FiPenTool,
  FiTag,
  FiSliders,
  FiSun,
  FiVolume2,
  FiWifi,
  FiDroplet,
  FiBriefcase,
  FiHome,
  FiCheck,
  FiMove,
} from "react-icons/fi";

// Reusable scroll reveal animation
const Reveal = ({ children, delay = 0, className = "" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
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
};

// const services = [
//   {
//     number: "01",
//     title: "Smart Security & Access",
//     description:
//       "Connected security solutions that help make residential and commercial spaces more secure and convenient.",
//     icon: FiShield,
//     image:
//       "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1000&q=85",
//     items: [
//       "CCTV & video doorbells",
//       "Smart and fingerprint locks",
//       "Motion sensors & alarm systems",
//       "Smart garage access",
//     ],
//     slug: "smart-security-access",
//   },
//   {
//     number: "02",
//     title: "Window Films & Glass Protection",
//     description:
//       "Improve privacy, comfort and glass protection with functional and decorative window film solutions.",
//     icon: FiLayers,
//     image:
//       "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
//     items: [
//       "Privacy & frosted films",
//       "Security & safety films",
//       "Solar and UV protection",
//       "Office & storefront films",
//     ],
//     slug: "window-films-glass-protection",
//   },
//   {
//     number: "03",
//     title: "Surface Protection / PPF",
//     description:
//       "Help preserve frequently used surfaces with protective films designed for everyday residential and commercial spaces.",
//     icon: FiShield,
//     image:
//       "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
//     items: [
//       "Countertop protection",
//       "Kitchen & appliance PPF",
//       "Furniture and desk protection",
//       "Reception & commercial surfaces",
//     ],
//     slug: "surface-protection-ppf",
//   },
//   {
//     number: "04",
//     title: "Wraps & Surface Customization",
//     description:
//       "Refresh interiors and everyday surfaces with customized wraps, finishes and feature applications.",
//     icon: FiPenTool,
//     image:
//       "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
//     items: [
//       "Kitchen cabinet & countertop wraps",
//       "Appliance and furniture wraps",
//       "Door and wall wraps",
//       "Commercial interior customization",
//     ],
//     slug: "wraps-surface-customization",
//   },
//   {
//     number: "05",
//     title: "Signs, Stickers & Decals",
//     description:
//       "Make spaces easier to recognize and navigate with custom signage, graphics and visual branding.",
//     icon: FiTag,
//     image:
//       "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=1000&q=85",
//     items: [
//       "Business & storefront signs",
//       "Window and wall graphics",
//       "Custom stickers and lettering",
//       "Directional and safety signage",
//     ],
//     slug: "signs-stickers-decals",
//   },
//   {
//     number: "06",
//     title: "Blinds & Window Coverings",
//     description:
//       "Bring privacy, light control and convenience to your windows with practical and motorized covering options.",
//     icon: FiSliders,
//     image:
//       "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=85",
//     items: [
//       "Roller and zebra blinds",
//       "Blackout and privacy blinds",
//       "Motorized and smart blinds",
//       "Office window coverings",
//     ],
//     slug: "blinds-window-coverings",
//   },
//   {
//     number: "07",
//     title: "Smart Lighting",
//     description:
//       "Create comfortable and functional environments through ambient, accent and connected lighting solutions.",
//     icon: FiSun,
//     image:
//       "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=85",
//     items: [
//       "LED and accent lighting",
//       "Under-cabinet lighting",
//       "Smart switches and dimmers",
//       "Motion-activated lighting",
//     ],
//     slug: "smart-lighting",
//   },
//   {
//     number: "08",
//     title: "Audio & Entertainment",
//     description:
//       "Bring entertainment and sound into your space with thoughtfully configured audio and TV installations.",
//     icon: FiVolume2,
//     image:
//       "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=1000&q=85",
//     items: [
//       "Ceiling and wall speakers",
//       "Multi-room audio",
//       "TV mounting and setup",
//       "Cable concealment and wiring",
//     ],
//     slug: "audio-entertainment",
//   },
//   {
//     number: "09",
//     title: "Smart Home & Connectivity",
//     description:
//       "Connect devices and improve everyday convenience with integrated smart-home and networking solutions.",
//     icon: FiWifi,
//     image:
//       "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1000&q=85",
//     items: [
//       "Mesh Wi-Fi and network setup",
//       "Smart thermostat integration",
//       "Connected home devices",
//       "Device app configuration",
//     ],
//     slug: "smart-home-connectivity",
//   },
//   {
//     number: "10",
//     title: "Property Care",
//     description:
//       "Maintain clean, presentable glass surfaces with residential and commercial window-care services.",
//     icon: FiDroplet,
//     image:
//       "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85",
//     items: [
//       "Residential window cleaning",
//       "Commercial glass cleaning",
//       "Storefront glass cleaning",
//       "Film-safe glass maintenance",
//     ],
//     slug: "property-care",
//   },
//   {
//     number: "11",
//     title: "Commercial Property Solutions",
//     description:
//       "Bring multiple property needs together for offices, retail spaces, storefronts and other commercial environments.",
//     icon: FiBriefcase,
//     image:
//       "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
//     items: [
//       "Storefront and office branding",
//       "Commercial security and access",
//       "Privacy films and signage",
//       "Lighting, audio and surface solutions",
//     ],
//     slug: "commercial-property-solutions",
//   },
// ];

// const values = [
//   {
//     number: "01",
//     title: "Multiple Specialties",
//     description:
//       "Security, automation, films, wraps, lighting, signage and property care brought together under one service destination.",
//   },
//   {
//     number: "02",
//     title: "Residential & Commercial",
//     description:
//       "Solutions for homes, offices, retail stores, storefronts and other property environments.",
//   },
//   {
//     number: "03",
//     title: "Practical Solutions",
//     description:
//       "A focus on understanding how a space is used and identifying solutions that suit its needs.",
//   },
//   {
//     number: "04",
//     title: "One Coordinated Experience",
//     description:
//       "Explore different property requirements through one point of contact instead of starting your search from scratch each time.",
//   },
// ];

// const pillars = [
//   {
//     title: "Protect",
//     subtitle: "Preserve what matters.",
//     description:
//       "Surface protection, window films, glass safety and property-care solutions help protect the spaces and surfaces you value.",
//     icon: FiShield,
//     image:
//       "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85",
//   },
//   {
//     title: "Secure",
//     subtitle: "Make spaces smarter.",
//     description:
//       "From CCTV and smart locks to connected access and home technology, bring more convenience and control to your property.",
//     icon: FiHome,
//     image:
//       "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1000&q=85",
//   },
//   {
//     title: "Style",
//     subtitle: "Make it your space.",
//     description:
//       "Refresh interiors and create visual identity with wraps, blinds, lighting, window films, graphics and custom signage.",
//     icon: FiPenTool,
//     image:
//       "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
//   },
//   {
//     title: "Automate",
//     subtitle: "Connect everyday living.",
//     description:
//       "Bring devices, lighting, audio, networking and smart-home features together for a more connected environment.",
//     icon: FiWifi,
//     image:
//       "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1000&q=85",
//   },
// ];


const ICON_MAP = {
  shield: FiShield,
  layers: FiLayers,
  pentool: FiPenTool,
  tag: FiTag,
  sliders: FiSliders,
  sun: FiSun,
  volume: FiVolume2,
  wifi: FiWifi,
  droplet: FiDroplet,
  briefcase: FiBriefcase,
  home: FiHome,
  check: FiCheck,
  move: FiMove,
};

const getIcon = (name) => {
  if (!name) return FiCheck;

  const normalized = String(name)
    .toLowerCase()
    .replace(/^fi/, "")
    .replace(/[^a-z]/g, "");

  return ICON_MAP[normalized] || FiCheck;
};

const getArray = (response, key) => {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.data?.[key])) {
    return response.data[key];
  }
  if (Array.isArray(response?.[key])) return response[key];

  return [];
};

const getAboutData = (response) =>
  response?.data?.about ||
  response?.data ||
  response?.about ||
  response;

const sortEnabled = (items = []) =>
  [...items]
    .filter((item) => item && item.enabled !== false)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));



    const getImage = (path) => {
  if (!path) return "";

  if (/^https?:\/\//i.test(path)) return path;

  const base = (
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"
  ).replace(/\/api\/?$/, "");

  return `${base}${path.startsWith("/") ? "" : "/"}${path}`;
};

export default function AboutPage() {
  const [services, setServices] = useState([]);
  const [pillars, setPillars] = useState([]);
  const [about, setAbout] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchAboutContent = async () => {
      try {
        setLoading(true);
        setError("");

        const [aboutResponse, servicesResponse, pillarsResponse] =
          await Promise.all([
            api.getAbout(),
            api.getServices(),
            api.getPillars(),
          ]);

        if (!isMounted) return;

        const aboutData = getAboutData(aboutResponse);

        setAbout(aboutData || {});

        setServices(
          sortEnabled(getArray(servicesResponse, "services"))
        );

        setPillars(
          sortEnabled(getArray(pillarsResponse, "pillars"))
        );
      } catch (err) {
        console.error("About page API error:", err);

        if (isMounted) {
          setError(err.message || "Failed to load page content.");
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchAboutContent();

    return () => {
      isMounted = false;
    };
  }, []);

  // Keep the existing page visible while data loads.
  if (loading) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-white">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-[#EAE7E2] border-t-[#C6382B]" />
          <p className="text-xs uppercase tracking-[0.15em] text-[#77716C]">
            Loading Property Treat...
          </p>
        </div>
      </main>
    );
  }

  if (about?.enabled === false) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-white">
        <p className="text-sm text-[#77716C]">
          About page is currently unavailable.
        </p>
      </main>
    );
  }

  const values = sortEnabled(about?.values || []);

  return (
    <main className="overflow-hidden bg-white text-[#1D1C1A]">

      {/* HERO SECTION */}
      <section className="relative bg-white px-5 pb-16 pt-32 md:px-12 md:pb-20 md:pt-40 lg:px-24 xl:px-40">
        <div className="mx-auto max-w-[1500px]">

          <Reveal>
            <div className="mb-9 flex items-center gap-3">
              <span className="h-px w-8 bg-[#C6382B]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C6382B]">
                PROPERTY TREAT CANADA / ABOUT US
              </p>
            </div>
          </Reveal>

          <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr]">

            <Reveal>
              <h1 className="max-w-3xl text-[clamp(2.4rem,4.5vw,4.5rem)] font-medium leading-[1.08] tracking-[-0.055em]">
                Everything your property needs.
                <span className="text-[#C6382B]">
                  {" "}All in one place.
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="max-w-md lg:ml-auto">
                <p className="text-[13px] leading-7 text-[#77716C]">
                  Property Treat Canada brings together smart technology,
                  security, protection, customization and property-care
                  solutions for residential and commercial spaces.
                </p>

                {/* <Link
                  href="/services"
                  className="group mt-6 inline-flex items-center gap-4 border-b border-[#C6382B]/40 pb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C6382B]"
                >
                  Explore Our Services
                  <FiArrowUpRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link> */}
              </div>
            </Reveal>

          </div>

          {/* HERO IMAGE */}
          <Reveal delay={0.2}>
            <div className="group relative mt-12 h-[280px] overflow-hidden bg-[#F1EFEB] md:mt-16 md:h-[450px]">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85"
                alt="Modern residential property"
                className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.025]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 flex flex-col justify-between gap-4 text-white md:bottom-9 md:left-10 md:right-10 md:flex-row md:items-end">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.22em] text-white/75">
                    SMART PROPERTY SOLUTIONS
                  </p>
                  <p className="mt-2 text-xl font-medium tracking-tight md:text-2xl">
                    Better spaces begin here.
                  </p>
                </div>

                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/90">
                  Protect. Secure. Style. Automate.
                </p>
              </div>
            </div>
          </Reveal>

          {/* BRAND STRIP */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE7E2] pb-6">
            <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#77716C]">
              Residential & Commercial Solutions
            </p>
            <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#C6382B]">
              One Property. Multiple Possibilities.
            </p>
          </div>

        </div>
      </section>

      {/* ABOUT / BRAND STORY */}
      <section className="bg-[#F7F6F3] px-5 py-20 md:px-12 md:py-28 lg:px-24 xl:px-40">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-2 lg:gap-20">

          <Reveal>
            <div>
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6382B]">
                WHO WE ARE
              </p>

              <h2 className="max-w-xl text-3xl font-medium leading-[1.15] tracking-[-0.04em] md:text-5xl">
                More than one service.
                <span className="text-[#C6382B]"> A complete property approach.</span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="space-y-5 text-[13px] leading-7 text-[#77716C]">
              <p>
                Every property has different needs. A home may need better
                security, connected lighting, privacy films or a refreshed
                interior. A business may need storefront branding, access
                systems, window graphics, commercial glass care or a more
                connected workspace.
              </p>

              <p>
                These needs are often handled by different specialists.
                Property Treat Canada brings a broad range of these services
                together, making it easier to explore solutions for different
                parts of your property through one destination.
              </p>

              <p>
                Whether you are improving a home, updating an office,
                refreshing a retail space or planning a new installation,
                our approach is centred on your property's requirements.
              </p>

              <p className="font-medium text-[#1D1C1A]">
                Different specialties. One destination. Solutions that work
                together.
              </p>
            </div>
          </Reveal>

        </div>
      </section>

      {/* FOUR BRAND PILLARS */}
      <section className="bg-[#1D1C1A] px-5 py-20 text-white md:px-12 md:py-28 lg:px-24 xl:px-40">
        <div className="mx-auto max-w-[1500px]">

          <Reveal>
            <div className="mb-12 max-w-2xl">
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E47768]">
                THE PROPERTY TREAT APPROACH
              </p>

              <h2 className="text-3xl font-medium leading-tight tracking-[-0.04em] md:text-5xl">
                Four ideas. One vision for better properties.
              </h2>

              <p className="mt-5 max-w-xl text-[13px] leading-7 text-white/55">
                Our services come together around four simple principles
                that guide the way we think about property solutions.
              </p>
            </div>
          </Reveal>

<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
  {pillars.map((item, index) => {
    const Icon = getIcon(item.id || item.icon);

    // Get the first available pillar image
    const firstImage = Array.isArray(item.images)
      ? item.images.find(Boolean)
      : item.image || "";

    return (
      <Reveal
        key={item._id || item.id || index}
        delay={index * 0.08}
      >
        <motion.div
          whileHover={{ y: -6 }}
          transition={{ duration: 0.3 }}
          className="group relative min-h-[370px] overflow-hidden bg-[#292725]"
        >
          {firstImage && (
            <img
              src={getImage(firstImage)}
              alt={`${item.name || "Property"} solutions`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent" />

          <div className="relative flex min-h-[370px] flex-col justify-between p-6">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold tracking-[0.15em] text-white/55">
                {String(index + 1).padStart(2, "0")}
              </span>

              <Icon className="text-xl text-[#F08A7D]" />
            </div>

            <div>
              <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F08A7D]">
                {item.id}
              </p>

              <h3 className="text-3xl font-medium tracking-[-0.04em]">
                {item.name}
              </h3>

              <p className="mt-4 text-[11px] leading-6 text-white/65">
                {item.text}
              </p>
            </div>
          </div>
        </motion.div>
      </Reveal>
    );
  })}
</div>

        </div>
      </section>

      {/* ALL SERVICES */}
      <section className="bg-white px-5 py-20 md:px-12 md:py-28 lg:px-24 xl:px-40">
        <div className="mx-auto max-w-[1500px]">

          <Reveal>
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6382B]">
                  WHAT WE BRING TOGETHER
                </p>

                <h2 className="text-3xl font-medium leading-tight tracking-[-0.04em] md:text-5xl">
                  Multiple specialties.
                  <span className="text-[#C6382B]"> One property partner.</span>
                </h2>

                <p className="mt-5 max-w-xl text-[13px] leading-7 text-[#77716C]">
                  Explore our range of services for homes, offices, retail
                  spaces and commercial properties.
                </p>
              </div>

              {/* <Link
                href="/services"
                className="group inline-flex w-fit items-center gap-3 border-b border-[#C6382B]/40 pb-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#C6382B]"
              >
                View All Services
                <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link> */}
            </div>
          </Reveal>

          <div className="grid gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
   {services.map((service, index) => {
  const Icon = getIcon(service.icon);

  const serviceItems = Array.isArray(service.items)
    ? service.items
    : Array.isArray(service.products)
      ? service.products.map((item) =>
          typeof item === "string" ? item : item.title
        )
      : [];

  return (
    <Reveal
      key={service._id || service.slug || index}
      delay={(index % 3) * 0.06}
    >
      <Link
        href={`/services/${service.slug}`}
        className="group block h-full"
      >
        <div className="relative h-[220px] overflow-hidden bg-[#F1EFEB]">
          {service.image ? (
            <img
              src={getImage(service.image)}
              alt={service.title}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <Icon className="text-4xl text-[#C6382B]" />
            </div>
          )}

          <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/20" />

          {/* <span className="absolute left-5 top-5 text-[10px] font-semibold tracking-[0.15em] text-white">
            {String(index + 1).padStart(2, "0")}
          </span> */}

          {/* <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center bg-white text-[#C6382B] transition-colors group-hover:bg-[#C6382B] group-hover:text-white">
            <Icon className="text-lg" />
          </span> */}
        </div>

        <div className="border-b border-[#EAE7E2] py-6">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-xl font-medium tracking-[-0.03em] transition-colors group-hover:text-[#C6382B]">
              {service.title}
            </h3>

            <FiArrowUpRight className="mt-1 shrink-0 text-lg text-[#C6382B] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </div>

          <p className="mt-3 text-[12px] leading-6 text-[#77716C]">
            {service.description}
          </p>

          {serviceItems.length > 0 && (
            <ul className="mt-5 space-y-2">
              {serviceItems.map((item, itemIndex) => (
                <li
                  key={itemIndex}
                  className="flex items-start gap-2 text-[11px] text-[#5F5B56]"
                >
                  <FiCheck className="mt-0.5 shrink-0 text-[#C6382B]" />
                  {item}
                </li>
              ))}
            </ul>
          )}

          <p className="mt-6 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#C6382B]">
            Explore Service
          </p>
        </div>
      </Link>
    </Reveal>
  );
})}
          </div>

        </div>
      </section>

      {/* RESIDENTIAL & COMMERCIAL */}
      <section className="bg-[#F7F6F3] px-5 py-20 md:px-12 md:py-28 lg:px-24 xl:px-40">
        <div className="mx-auto max-w-[1500px]">

          <Reveal>
            <div className="mb-12 max-w-2xl">
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6382B]">
                WHERE WE MAKE A DIFFERENCE
              </p>

              <h2 className="text-3xl font-medium leading-tight tracking-[-0.04em] md:text-5xl">
                Solutions for the spaces you live and work in.
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2">

            <Reveal>
              <div className="group relative h-[420px] overflow-hidden bg-[#E5E0D8]">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
                  alt="Modern residential interior"
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7 text-white md:p-10">
                  <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#F08A7D]">
                    FOR YOUR HOME
                  </p>

                  <h3 className="text-3xl font-medium tracking-[-0.04em]">
                    Residential Solutions
                  </h3>

                  <p className="mt-4 max-w-md text-[12px] leading-6 text-white/75">
                    From smart locks and connected lighting to window films,
                    blinds, surface protection and entertainment, bring
                    different home improvements together.
                  </p>

                  <Link
                    href="/residential"
                    className="mt-6 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.15em]"
                  >
                    Explore Solutions
                    <FiArrowUpRight />
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="group relative h-[420px] overflow-hidden bg-[#E5E0D8]">
                <img
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"
                  alt="Modern commercial workspace"
                  className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-7 text-white md:p-10">
                  <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#F08A7D]">
                    FOR YOUR BUSINESS
                  </p>

                  <h3 className="text-3xl font-medium tracking-[-0.04em]">
                    Commercial Solutions
                  </h3>

                  <p className="mt-4 max-w-md text-[12px] leading-6 text-white/75">
                    Support your business environment with storefront
                    branding, security systems, privacy films, signage,
                    commercial lighting, audio and property care.
                  </p>

                  <Link
                    href="/commercial"
                    className="mt-6 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.15em]"
                  >
                    Explore Solutions
                    <FiArrowUpRight />
                  </Link>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* WHY PROPERTY TREAT */}
      <section className="bg-white px-5 py-20 md:px-12 md:py-28 lg:px-24 xl:px-40">
        <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-[0.85fr_1.15fr]">

          <Reveal>
            <div className="lg:sticky lg:top-32">
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C6382B]">
                WHY PROPERTY TREAT
              </p>

              <h2 className="text-3xl font-medium leading-tight tracking-[-0.04em] md:text-5xl">
                Different needs.
                <span className="text-[#C6382B]"> One place to start.</span>
              </h2>

              <p className="mt-6 max-w-md text-[13px] leading-7 text-[#77716C]">
                Property improvements often involve more than one type of
                service. We bring different specialties together so you
                can explore the solutions your property needs in one place.
              </p>

              <Link
                href="/contact"
                className="group mt-8 inline-flex items-center gap-4 bg-[#C6382B] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#A92D27]"
              >
                Discuss Your Project
                <FiArrowUpRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </div>
          </Reveal>

          <div className="space-y-0">
{values.map((item, index) => (
  <Reveal
    key={item._id || item.number || index}
    delay={index * 0.08}
  >
    <div className="grid gap-4 border-b border-[#EAE7E2] py-7 sm:grid-cols-[60px_1fr]">
      <span className="text-[11px] font-semibold tracking-[0.15em] text-[#C6382B]">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div>
        <h3 className="text-xl font-medium tracking-[-0.03em]">
          {item.title}
        </h3>

        <p className="mt-3 max-w-xl text-[12px] leading-6 text-[#77716C]">
          {item.description}
        </p>
      </div>
    </div>
  </Reveal>
))}
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#F4F2ED] px-5 py-20 md:px-12 md:py-28 lg:px-24 xl:px-40">
        <div className="mx-auto max-w-[1500px]">

          <Reveal>
            <div className="relative overflow-hidden bg-[#1D1C1A] px-7 py-14 text-white md:px-14 md:py-20">

              <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -right-8 -top-20 h-56 w-56 rounded-full border border-white/10" />

              <div className="relative z-10 max-w-3xl">
                <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F08A7D]">
                  LET'S TALK ABOUT YOUR PROPERTY
                </p>

                <h2 className="text-3xl font-medium leading-tight tracking-[-0.045em] md:text-5xl">
                  One property.
                  <span className="text-[#F08A7D]"> Multiple possibilities.</span>
                </h2>

                <p className="mt-6 max-w-xl text-[13px] leading-7 text-white/60">
                  Whether you are planning a home upgrade, improving a
                  commercial space or exploring a specific installation,
                  let's discuss what your property needs.
                </p>

                <div className="mt-9 flex flex-wrap gap-4">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-4 bg-[#C6382B] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#A92D27]"
                  >
                    Get In Touch
                    <FiArrowUpRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>

                  {/* <Link
                    href="/services"
                    className="inline-flex items-center gap-3 border border-white/25 px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white"
                  >
                    Explore Services
                    <FiMove />
                  </Link> */}
                </div>
              </div>

              <p className="relative z-10 mt-16 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35">
                PROPERTY TREAT CANADA — SMART PROPERTY SOLUTIONS
              </p>
            </div>
          </Reveal>

        </div>
      </section>

    </main>
  );
}
