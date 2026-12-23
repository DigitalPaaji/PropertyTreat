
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
  FiLock,
  FiStar,
  FiSettings,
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
  lock: FiLock,
  star: FiStar,
  settings: FiSettings,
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

const sortEnabled = (items = []) =>
  [...items]
    .filter((item) => item && item.enabled !== false)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));



    const getImage = (path) => {
  if (!path) return "";

  // Only backend uploads need the API origin
  if (!/^\/?uploads\//i.test(path)) return path;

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
          await Promise.allSettled([
            api.getAbout(),
            api.getServices(),
            api.getPillars(),
          ]);

        if (!isMounted) return;

        const value = (r) => (r.status === "fulfilled" ? r.value : null);

        setAbout(value(aboutResponse)?.data || {});
        setServices(sortEnabled(getArray(value(servicesResponse), "services")));
        setPillars(sortEnabled(getArray(value(pillarsResponse), "pillars")));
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
          <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-[#EAE7E2] border-t-[#E76425]" />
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

  const hero = about?.hero || {};
  const story = about?.story || {};
  const approach = about?.pillarsSection || {};
  const offer = about?.servicesSection || {};
  const property = about?.propertySection || {};
  const why = about?.whySection || {};
  const cta = about?.cta || {};

  const paragraphs = story.paragraphs?.filter(Boolean) || [];

  // About admin pillars win; the Pillars collection is the fallback
  const pillarCards = about?.pillars?.length
    ? sortEnabled(about.pillars).filter((p) => p.title).map((p) => {
        const match = pillars.find(
          (c) => c.name?.toLowerCase() === p.title.toLowerCase()
        );
        return {
          key: p._id || p.title,
          icon: p.icon,
          label: p.subtitle,
          name: p.title,
          text: p.description,
          image: p.image || match?.images?.find(Boolean) || match?.image,
        };
      })
    : pillars.map((p) => ({
        key: p._id || p.id,
        icon: p.id || p.icon,
        label: p.id,
        name: p.name,
        text: p.text,
        image: p.images?.find(Boolean) || p.image,
      }));

  const propertyCards = [
    {
      type: "residential",
      eyebrow: "FOR YOUR HOME",
      title: "Residential Solutions",
      description: "Smart locks, lighting, window films, blinds, surface protection and entertainment for your home.",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
    },
    {
      type: "commercial",
      eyebrow: "FOR YOUR BUSINESS",
      title: "Commercial Solutions",
      description: "Storefront branding, security, privacy films, signage, lighting, audio and property care.",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",
    },
  ]
    .map((base) => ({ ...base, saved: property[base.type] || {} }))
    .filter((card) => card.saved.enabled !== false);

  return (
    <div className="overflow-hidden bg-white text-[#1D1C1A]">

      {/* HERO SECTION */}
      {hero.enabled !== false && (
      <section className="relative bg-white px-5 pb-16 pt-32 md:px-12 md:pb-20 md:pt-40 lg:px-24 xl:px-40">
        <div className="mx-auto max-w-[1500px]">

          <Reveal>
            <div className="mb-9 flex items-center gap-3">
              <span className="h-px w-8 bg-[#E76425]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E76425]">{hero.eyebrow || "PROPERTY TREAT CANADA / ABOUT US"}</p>
            </div>
          </Reveal>

          <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr]">

            <Reveal>
              <h1 className="max-w-3xl text-[clamp(2.4rem,4.5vw,4.5rem)] font-medium leading-[1.08] tracking-[-0.055em]">
                {hero.heading || "Everything your property needs."}
                <span className="text-[#E76425]">
                  {" "}{hero.highlight || hero.highlightedHeading || "All in one place."}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="max-w-md lg:ml-auto">
                <p className="text-[13px] leading-7 text-[#77716C]">{hero.description || "Property Treat Canada brings together smart technology, security, protection, customization and property-care solutions for residential and commercial spaces."}</p>

              </div>
            </Reveal>

          </div>

          {/* HERO IMAGE */}
          <Reveal delay={0.2}>
            <div className="group relative mt-12 h-[280px] overflow-hidden bg-[#F1EFEB] md:mt-16 md:h-[450px]">
              <img
                src={getImage(hero.image) || "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=85"}
                alt={hero.imageAlt || "Modern residential property"}
                className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.025]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 flex flex-col justify-between gap-4 text-white md:bottom-9 md:left-10 md:right-10 md:flex-row md:items-end">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.22em] text-white/75">{hero.imageLabel || "SMART PROPERTY SOLUTIONS"}</p>
                  <p className="mt-2 text-xl font-medium tracking-tight md:text-2xl">{hero.imageCaption || "Better spaces begin here."}</p>
                </div>

                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/90">
                  Protect. Secure. Style. Automate.
                </p>
              </div>
            </div>
          </Reveal>

          {/* BRAND STRIP */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#EAE7E2] pb-6">
            <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#77716C]">{hero.stripLeft || "Residential & Commercial Solutions"}</p>
            <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#E76425]">{hero.stripRight || "One Property. Multiple Possibilities."}</p>
          </div>

        </div>
      </section>
      )}

      {/* ABOUT / BRAND STORY */}
      {story.enabled !== false && (
      <section className="bg-[#F7F6F3] px-5 py-20 md:px-12 md:py-28 lg:px-24 xl:px-40">
        <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-2 lg:gap-20">

          <Reveal>
            <div>
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E76425]">{story.eyebrow || "WHO WE ARE"}</p>

              <h2 className="max-w-xl text-3xl font-medium leading-[1.15] tracking-[-0.04em] md:text-5xl">
                {story.heading || "More than one service."}
                <span className="text-[#E76425]"> {story.highlight || story.highlightedHeading || "A complete property approach."}</span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="space-y-5 text-[13px] leading-7 text-[#77716C]">
              {(paragraphs.length ? paragraphs : [
                "Every property has different needs, from security and lighting to storefront branding and glass care.",
                "Property Treat Canada brings these services together through one destination.",
              ]).map((text, i) => (
                <p key={i}>{text}</p>
              ))}

              <p className="font-medium text-[#1D1C1A]">
                {story.closingText || "Different specialties. One destination. Solutions that work together."}
              </p>
            </div>
          </Reveal>

        </div>
      </section>
      )}

      {/* FOUR BRAND PILLARS */}
      {approach.enabled !== false && (
      <section className="bg-[#1D1C1A] px-5 py-20 text-white md:px-12 md:py-28 lg:px-24 xl:px-40">
        <div className="mx-auto max-w-[1500px]">

          <Reveal>
            <div className="mb-12 max-w-2xl">
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E47768]">{approach.eyebrow || "THE PROPERTY TREAT APPROACH"}</p>

              <h2 className="text-3xl font-medium leading-tight tracking-[-0.04em] md:text-5xl">{approach.heading || "Four ideas. One vision for better properties."}</h2>

              <p className="mt-5 max-w-xl text-[13px] leading-7 text-white/55">{approach.description || "Our services come together around four simple principles."}</p>
            </div>
          </Reveal>

<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
  {pillarCards.map((item, index) => {
    const Icon = getIcon(item.icon);

    return (
      <Reveal
        key={item.key || index}
        delay={index * 0.08}
      >
        <motion.div
          whileHover={{ y: -6 }}
          transition={{ duration: 0.3 }}
          className="group relative min-h-[370px] overflow-hidden bg-[#292725]"
        >
          {item.image && (
            <img
              src={getImage(item.image)}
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
                {item.label}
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
      )}

      {/* ALL SERVICES */}
      {offer.enabled !== false && (
      <section className="bg-white px-5 py-20 md:px-12 md:py-28 lg:px-24 xl:px-40">
        <div className="mx-auto max-w-[1500px]">

          <Reveal>
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E76425]">{offer.eyebrow || "WHAT WE BRING TOGETHER"}</p>

                <h2 className="text-3xl font-medium leading-tight tracking-[-0.04em] md:text-5xl">
                  {offer.heading || "Multiple specialties."}
                  <span className="text-[#E76425]"> {offer.highlight || offer.highlightedHeading || "One property partner."}</span>
                </h2>

                <p className="mt-5 max-w-xl text-[13px] leading-7 text-[#77716C]">{offer.description || "Explore our range of services for homes, offices, retail spaces and commercial properties."}</p>
              </div>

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
              <Icon className="text-4xl text-[#E76425]" />
            </div>
          )}

          <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/20" />


        </div>

        <div className="border-b border-[#EAE7E2] py-6">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-xl font-medium tracking-[-0.03em] transition-colors group-hover:text-[#E76425]">
              {service.title}
            </h3>

            <FiArrowUpRight className="mt-1 shrink-0 text-lg text-[#E76425] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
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
                  <FiCheck className="mt-0.5 shrink-0 text-[#E76425]" />
                  {item}
                </li>
              ))}
            </ul>
          )}

          <p className="mt-6 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#E76425]">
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
      )}

      {/* RESIDENTIAL & COMMERCIAL */}
      {property.enabled !== false && (
      <section className="bg-[#F7F6F3] px-5 py-20 md:px-12 md:py-28 lg:px-24 xl:px-40">
        <div className="mx-auto max-w-[1500px]">

          <Reveal>
            <div className="mb-12 max-w-2xl">
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E76425]">{property.eyebrow || "WHERE WE MAKE A DIFFERENCE"}</p>

              <h2 className="text-3xl font-medium leading-tight tracking-[-0.04em] md:text-5xl">{property.heading || "Solutions for the spaces you live and work in."}</h2>
              {property.description && (
                <p className="mt-5 text-[13px] leading-7 text-[#77716C]">{property.description}</p>
              )}
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2">
            {propertyCards.map(({ type, saved, ...base }, index) => (
              <Reveal key={type} delay={index * 0.12}>
                <div className="group relative h-[420px] overflow-hidden bg-[#E5E0D8]">
                  <img
                    src={getImage(saved.image) || base.image}
                    alt={saved.imageAlt || base.title}
                    className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-7 text-white md:p-10">
                    <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#F08A7D]">
                      {saved.eyebrow || base.eyebrow}
                    </p>
                    <h3 className="text-3xl font-medium tracking-[-0.04em]">
                      {saved.title || saved.heading || base.title}
                    </h3>
                    <p className="mt-4 max-w-md text-[12px] leading-6 text-white/75">
                      {saved.description || base.description}
                    </p>
                    <Link
                      href={saved.href || saved.buttonLink || `/${type}`}
                      className="mt-6 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.15em]"
                    >
                      {saved.buttonLabel || saved.buttonText || "Explore Solutions"}
                      <FiArrowUpRight />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* WHY PROPERTY TREAT */}
      {why.enabled !== false && (
      <section className="bg-white px-5 py-20 md:px-12 md:py-28 lg:px-24 xl:px-40">
        <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-[0.85fr_1.15fr]">

          <Reveal>
            <div className="lg:sticky lg:top-32">
              <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E76425]">{why.eyebrow || "WHY PROPERTY TREAT"}</p>

              <h2 className="text-3xl font-medium leading-tight tracking-[-0.04em] md:text-5xl">
                {why.heading || "Different needs."}
                <span className="text-[#E76425]"> {why.highlight || why.highlightedHeading || "One place to start."}</span>
              </h2>

              <p className="mt-6 max-w-md text-[13px] leading-7 text-[#77716C]">{why.description || "Property improvements often involve more than one type of service. We bring different specialties together in one place."}</p>

              <Link
                href={why.buttonHref || why.buttonLink || "/contact"}
                className="group mt-8 inline-flex items-center gap-4 bg-[#E76425] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#A92D27]"
              >
                {why.buttonLabel || why.buttonText || "Discuss Your Project"}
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
      <span className="text-[11px] font-semibold tracking-[0.15em] text-[#E76425]">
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
      )}

      {/* FINAL CTA */}
      {cta.enabled !== false && (
      <section className="bg-[#F4F2ED] px-5 py-20 md:px-12 md:py-28 lg:px-24 xl:px-40">
        <div className="mx-auto max-w-[1500px]">

          <Reveal>
            <div className="relative overflow-hidden bg-[#1D1C1A] px-7 py-14 text-white md:px-14 md:py-20">

              <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -right-8 -top-20 h-56 w-56 rounded-full border border-white/10" />

              <div className="relative z-10 max-w-3xl">
                <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F08A7D]">{cta.eyebrow || "LET'S TALK ABOUT YOUR PROPERTY"}</p>

                <h2 className="text-3xl font-medium leading-tight tracking-[-0.045em] md:text-5xl">
                  {cta.heading || "One property."}
                  <span className="text-[#F08A7D]"> {cta.highlight || cta.highlightedHeading || "Multiple possibilities."}</span>
                </h2>

                <p className="mt-6 max-w-xl text-[13px] leading-7 text-white/60">{cta.description || "Whether you are planning a home upgrade or improving a commercial space, let's discuss what your property needs."}</p>

                <div className="mt-9 flex flex-wrap gap-4">
                  <Link
                    href={cta.primaryButtonLink || "/contact"}
                    className="group inline-flex items-center gap-4 bg-[#E76425] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#A92D27]"
                  >
                    {cta.primaryButtonText || "Get In Touch"}
                    <FiArrowUpRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>

                  {cta.secondaryButtonText && (
                    <Link
                      href={cta.secondaryButtonLink || "/contact"}
                      className="inline-flex items-center gap-3 border border-white/25 px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-white hover:border-white"
                    >
                      {cta.secondaryButtonText}
                    </Link>
                  )}

                </div>
              </div>

              <p className="relative z-10 mt-16 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/35">{cta.footerText || "PROPERTY TREAT CANADA — SMART PROPERTY SOLUTIONS"}</p>
            </div>
          </Reveal>

        </div>
      </section>
      )}

    </div>
  );
}

