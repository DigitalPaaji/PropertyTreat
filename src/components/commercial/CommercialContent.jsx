
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiArrowLeft,
} from "react-icons/fi";

import MaskedHeading from "../../components/home/MaskedHeading";
import Fade from "../../components/ui/Fade";

// ==========================================
// COMMERCIAL SERVICE DATA
// ==========================================

// const commercialServices = [
//   {
//     id: "security",
//     number: "01",
//     title: "Smart Security & Access",
//     category: "COMMERCIAL SECURITY",
//     description:
//       "Connected security and access solutions designed to help businesses monitor their premises, manage entry and improve everyday property awareness.",
//     image:
//       "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1400&q=85",
//     products: [
//       "Commercial CCTV Camera Installation",
//       "Video Doorbell Installation",
//       "Smart Lock Installation",
//       "Keypad / Fingerprint Lock Installation",
//       "Door & Window Sensors",
//       "Motion Sensors",
//       "Smart Garage Door Controllers",
//       "Alarm System Setup",
//       "Security Device Setup & Integration",
//     ],
//   },
//   {
//     id: "films",
//     number: "02",
//     title: "Window Films & Glass Protection",
//     category: "COMMERCIAL GLASS PROTECTION",
//     description:
//       "Window film solutions for storefronts, offices and commercial glass. Improve privacy, manage sunlight and add protection to frequently exposed glass surfaces.",
//     image:
//       "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
//     products: [
//       "Security Window Film",
//       "Safety Window Film",
//       "Privacy / Black Window Tint",
//       "Frosted Window Film",
//       "Decorative Window Film",
//       "Solar / Heat-Rejection Window Film",
//       "UV Protection Film",
//       "Anti-Glare Film",
//       "Anti-Graffiti Film",
//       "Storefront Glass Film",
//       "Office Partition Privacy Film",
//       "Balcony Glass Privacy Film",
//       "Mirror Safety / Protection Film",
//     ],
//   },
//   {
//     id: "ppf",
//     number: "03",
//     title: "Surface Protection / PPF",
//     category: "COMMERCIAL SURFACE PROTECTION",
//     description:
//       "Protect high-use surfaces in commercial spaces with transparent protective films designed for counters, work areas, reception desks and appliances.",
//     image:
//       "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=85",
//     products: [
//       "Countertop PPF",
//       "Kitchen Counter Protection Film",
//       "Quartz / Marble Protection Film",
//       "Dining Table Protection Film",
//       "Desk Protection Film",
//       "Vanity Protection Film",
//       "Fridge PPF",
//       "Appliance Protection Film",
//       "Cabinet Surface Protection",
//       "Commercial Counter Protection",
//       "Reception Desk Protection Film",
//       "High-Touch Surface Protection Film",
//     ],
//   },
//   {
//     id: "wraps",
//     number: "04",
//     title: "Wraps & Surface Customization",
//     category: "COMMERCIAL INTERIOR CUSTOMIZATION",
//     description:
//       "Refresh business interiors, furniture and retail spaces with decorative vinyl wraps and customized surface finishes.",
//     image:
//       "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
//     products: [
//       "Kitchen Cabinet Wraps",
//       "Countertop Wraps",
//       "Fridge Wraps",
//       "Dishwasher Wraps",
//       "Appliance Wraps",
//       "Office Furniture Wraps",
//       "Reception Desk Wraps",
//       "Door Wraps",
//       "Wall Wraps",
//       "Feature Wall Vinyl",
//       "Elevator Wraps",
//       "Commercial Interior Wraps",
//       "Retail Display Wraps",
//     ],
//   },
//   {
//     id: "signage",
//     number: "05",
//     title: "Signs, Stickers & Decals",
//     category: "BUSINESS SIGNAGE & BRANDING",
//     description:
//       "Make your business easier to recognize with custom signage, window graphics, decals and visual branding for commercial spaces.",
//     image:
//       "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
//     products: [
//       "Business Signs",
//       "Storefront Signs",
//       "Window Graphics",
//       "Window Decals",
//       "Wall Decals",
//       "Floor Decals",
//       "Door Decals",
//       "Business Hours Stickers",
//       "Promotional Stickers",
//       "Custom Stickers",
//       "Custom Cut-Vinyl Lettering",
//       "Office Name Signs",
//       "Room Name Signs",
//       "Directional Signs",
//       "Safety Signs",
//       "Unit Number Signs",
//       "House Number Signs",
//       "Reception Logos",
//       "Frosted Logo Films",
//       "Custom Branding Graphics",
//     ],
//   },
//   {
//     id: "blinds",
//     number: "06",
//     title: "Blinds & Window Coverings",
//     category: "COMMERCIAL WINDOW COVERINGS",
//     description:
//       "Practical and stylish window coverings for offices and commercial environments, with options for light control, privacy and motorized operation.",
//     image:
//       "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85",
//     products: [
//       "Roller Blinds",
//       "Zebra Blinds",
//       "Blackout Blinds",
//       "Privacy Blinds",
//       "Motorized Blinds",
//       "Smart Blinds",
//       "Remote-Controlled Shades",
//       "Office Blinds",
//       "Commercial Window Coverings",
//     ],
//   },
//   {
//     id: "lighting",
//     number: "07",
//     title: "Smart Lighting",
//     category: "COMMERCIAL LIGHTING",
//     description:
//       "Lighting and smart control installations for offices, retail displays and business interiors. Combine functional illumination with atmosphere and convenience.",
//     image:
//       "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
//     products: [
//       "Ambient Lighting",
//       "LED Strip Lighting",
//       "Under-Cabinet Lighting",
//       "Staircase Lighting",
//       "TV Backlighting",
//       "Accent Lighting",
//       "Smart Switch Installation",
//       "Smart Dimmer Installation",
//       "Motion-Activated Lighting",
//       "Office Ambient Lighting",
//       "Retail Display Lighting",
//     ],
//   },
//   {
//     id: "audio",
//     number: "08",
//     title: "Audio & Entertainment",
//     category: "COMMERCIAL AUDIO SOLUTIONS",
//     description:
//       "Audio, speaker and television installations for offices, restaurants and retail spaces, with organized wiring and connected entertainment setups.",
//     image:
//       "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
//     products: [
//       "Ceiling Speaker Installation",
//       "Wall Speaker Installation",
//       "Multi-Room Audio Setup",
//       "Soundbar Installation",
//       "TV Mounting",
//       "TV Setup",
//       "Office Audio Setup",
//       "Restaurant / Retail Speaker Setup",
//       "Smart Speaker Setup",
//       "Cable Concealment",
//       "Wire Management",
//     ],
//   },
//   {
//     id: "connectivity",
//     number: "09",
//     title: "Smart Home & Connectivity",
//     category: "CONNECTED COMMERCIAL SPACES",
//     description:
//       "Bring compatible security, access and smart devices together with network setup, connectivity improvements and device configuration.",
//     image:
//       "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1400&q=85",
//     products: [
//       "Mesh Wi-Fi Installation",
//       "Wi-Fi Dead-Zone Solutions",
//       "Router Setup",
//       "Smart Home Device Setup",
//       "Smart Thermostat Installation",
//       "Smart Lighting Integration",
//       "Smart Lock Integration",
//       "CCTV Network Setup",
//       "Video Doorbell Setup",
//       "Smart Garage Integration",
//       "Smart Speaker Integration",
//       "Device App Setup & Configuration",
//     ],
//   },
//   {
//     id: "property-care",
//     number: "10",
//     title: "Property Care",
//     category: "COMMERCIAL GLASS MAINTENANCE",
//     description:
//       "Keep commercial glass and window surfaces clean and presentable with interior, exterior and film-safe cleaning solutions.",
//     image:
//       "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
//     products: [
//       "Residential Window Cleaning",
//       "Commercial Window Cleaning",
//       "Storefront Glass Cleaning",
//       "Interior Window Cleaning",
//       "Exterior Window Cleaning",
//       "Film-Safe Glass Cleaning",
//       "Mirror Cleaning",
//       "Office Glass Cleaning",
//       "Regular Commercial Glass Maintenance",
//     ],
//   },
//   {
//     id: "commercial-solutions",
//     number: "11",
//     title: "Commercial Property Solutions",
//     category: "COMPLETE BUSINESS SOLUTIONS",
//     description:
//       "Bring multiple property services together under one roof. From storefront branding and security to glass protection, signage, lighting and commercial interiors.",
//     image:
//       "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
//     products: [
//       "Storefront Branding",
//       "Office Branding",
//       "Retail Window Graphics",
//       "Reception Area Branding",
//       "Privacy Film for Offices",
//       "Security Film for Storefronts",
//       "Commercial CCTV",
//       "Smart Access Systems",
//       "Commercial Blinds",
//       "Commercial Audio",
//       "Commercial Ambient Lighting",
//       "Directional Signage",
//       "Safety Signage",
//       "Wall Graphics",
//       "Floor Graphics",
//       "Commercial Surface Protection",
//       "Anti-Graffiti Film",
//       "Retail Display Wraps",
//     ],
//   },
// ];

// ==========================================
// PRODUCT DESCRIPTIONS
// ==========================================

const getProductDescription = (title, category) => {
  const name = title.toLowerCase();

  if (name.includes("cctv") || name.includes("camera")) {
    return "Monitor business premises with strategically installed cameras and convenient viewing access.";
  }

  if (name.includes("doorbell")) {
    return "Manage visitor access and see who is at your business entrance with connected doorbell technology.";
  }

  if (
    name.includes("lock") ||
    name.includes("keypad") ||
    name.includes("fingerprint") ||
    name.includes("access")
  ) {
    return "Manage entry with convenient access-control and modern locking solutions.";
  }

  if (name.includes("sensor") || name.includes("alarm")) {
    return "Add awareness and receive alerts when unexpected activity is detected.";
  }

  if (
    name.includes("film") ||
    name.includes("tint") ||
    name.includes("glass")
  ) {
    return "Improve privacy, manage sunlight or add protection to commercial glass surfaces.";
  }

  if (name.includes("ppf") || name.includes("protection")) {
    return "Help protect frequently used commercial surfaces from scratches and everyday wear.";
  }

  if (name.includes("wrap") || name.includes("vinyl")) {
    return "Refresh business interiors and surfaces with decorative vinyl finishes.";
  }

  if (name.includes("blind") || name.includes("shade")) {
    return "Manage natural light and privacy with practical manual or motorized window coverings.";
  }

  if (name.includes("lighting") || name.includes("led")) {
    return "Add functional and decorative lighting to enhance the atmosphere of your business.";
  }

  if (
    name.includes("speaker") ||
    name.includes("audio") ||
    name.includes("sound") ||
    name.includes("tv")
  ) {
    return "Create an organized audio and entertainment experience with professionally installed equipment.";
  }

  if (name.includes("wifi") || name.includes("router") || name.includes("network")) {
    return "Improve connectivity and bring compatible property devices together.";
  }

  if (
    name.includes("sign") ||
    name.includes("decal") ||
    name.includes("sticker") ||
    name.includes("branding") ||
    name.includes("graphics")
  ) {
    return "Present your business identity with custom graphics, signage and visual branding.";
  }

  if (name.includes("cleaning") || name.includes("maintenance")) {
    return "Keep commercial glass and property surfaces clean, clear and presentable.";
  }

  return `A practical ${(category || "commercial").toLowerCase()} solution designed to support your property's functionality and appearance.`;
//   return `A practical ${category.toLowerCase()} solution designed to support your property's functionality and appearance.`;
};

// ==========================================
// SECTION LABEL
// ==========================================

function SectionLabel({ children }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.2em] text-brand">
      <span className="h-px w-8 bg-brand" />
      {children}
    </p>
  );
}

// ==========================================
// COMMERCIAL HERO
// ==========================================

function CommercialHero() {
  return (
    <section className="relative overflow-hidden bg-white px-5 pb-16 pt-32 text-ink md:px-12 md:pb-24 md:pt-40 lg:px-24 xl:px-40">
      <div className="mx-auto max-w-[1500px]">
        <Fade>
          <div className="mb-16 flex flex-wrap items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink/40">
            <Link href="/" className="transition hover:text-brand">
              Home
            </Link>
            <span>/</span>
            <Link href="/services" className="transition hover:text-brand">
              Services
            </Link>
            <span>/</span>
            <span className="text-brand">Commercial</span>
          </div>
        </Fade>

        <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.65fr]">
          <div className="max-w-5xl">
            <MaskedHeading
              text="Commercial Solutions."
              mediaType="video"
              src="/reel.mp4"
              poster="/images/hero-1.jpg"
              fillScale={1.3}
              parallax={25}
              reveal="scale"
              trigger="view"
              spotlight
              spotlightRadius={180}
              outline
            />
          </div>

          <Fade y={30} delay={0.15}>
            <div className="pb-2 lg:pl-8">
              <p className="max-w-lg text-[14px] leading-8 text-ink/60 md:text-[15px]">
                From smart security and glass protection to signage, wraps,
                lighting, audio and property care — Property Treat brings
                different commercial property specialties together in one
                place.
              </p>

              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand">
                Protect • Secure • Style • Automate
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-4 border-b border-brand pb-3 text-[12px] font-bold uppercase tracking-[0.18em] text-brand transition hover:gap-6"
                >
                  Request a Quote
                  <FiArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                {/* <Link
                  href="/services"
                  className="group inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.18em] text-ink/50 transition hover:text-brand"
                >
                  <FiArrowLeft size={15} />
                  All Services
                </Link> */}
              </div>
            </div>
          </Fade>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// COMMERCIAL SERVICE TABS
// ==========================================

function CommercialTabs({ services = [], loadError = false }) {
  const [activeTab, setActiveTab] = useState(0);

  const commercialServices = services
    .filter((service) => service.enabled !== false)
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  const currentIndex =
    activeTab < commercialServices.length ? activeTab : 0;

  const activeService = commercialServices[currentIndex];

  const products = Array.isArray(activeService?.services)
    ? activeService.services
        .filter((product) => product && product.enabled !== false)
        .slice()
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    : [];

  const getNumber = (service, index) =>
    service.number || String(index + 1).padStart(2, "0");

  const getImage = (image) => {
    if (typeof image === "string") return image;
    return image?.url || image?.src || "";
  };

  const serviceImage =
    getImage(activeService?.image) ||
    getImage(activeService?.hero?.image) ||
    getImage(activeService?.hero) ||
    "/images/hero-1.jpg";

  return (
    <section
      id="commercial-products"
      className="scroll-mt-24 px-5 py-16 md:px-12 md:py-24 lg:px-24 xl:px-40"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-8 border-t border-ink/10 pt-10">
          <SectionLabel>COMPLETE SERVICE COLLECTION</SectionLabel>

          <h2 className="text-2xl font-medium tracking-tight text-ink md:text-3xl">
            Commercial Solutions. All Under One Roof.
          </h2>

          <p className="mt-3 max-w-2xl text-[13px] leading-7 text-ink/55">
            Explore our complete range of services for offices, retail
            spaces, storefronts and commercial properties.
          </p>
        </div>

        {loadError ? (
          <p role="alert" className="border border-ink/10 bg-white p-6 text-sm text-ink/60">
            Unable to load commercial services right now. Please refresh
            the page to try again.
          </p>
        ) : !activeService ? (
          <p className="border border-ink/10 bg-white p-6 text-sm text-ink/60">
            No commercial services are available at the moment.
          </p>
        ) : (
          <>
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
              {/* LEFT SIDEBAR */}
              <div className="lg:sticky lg:top-24 lg:self-start">
                <aside className="h-fit border border-ink/10 bg-white p-4">
                  <div className="mb-4 flex items-center justify-between px-2">
                    <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-ink/40">
                      Commercial Services
                    </p>

                    <span className="text-[10px] text-ink/35">
                      {String(commercialServices.length).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-1 lg:grid-cols-1">
                    {commercialServices.map((service, index) => (
                      <button
                        key={service._id || service.slug || index}
                        type="button"
                        onClick={() => setActiveTab(index)}
                        aria-pressed={currentIndex === index}
                        className={`group flex min-h-[58px] items-center gap-3 px-3 py-3 text-left transition duration-300 ${
                          currentIndex === index
                            ? "bg-brand text-white"
                            : "text-ink/60 hover:bg-[#F7F6F3] hover:text-brand"
                        }`}
                      >
                        {/* <span
                          className={`text-[9px] font-bold ${
                            currentIndex === index
                              ? "text-white/60"
                              : "text-ink/30"
                          }`}
                        >
                          {getNumber(service, index)}
                        </span> */}

                        <span className="flex-1 text-[10px] font-semibold leading-4">
                          {service.title}
                        </span>

                        <FiArrowUpRight
                          size={14}
                          className={`shrink-0 transition-transform ${
                            currentIndex === index
                              ? "translate-x-0 text-white"
                              : "opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </aside>
              </div>

              {/* RIGHT CONTENT */}
              <div className="min-w-0">
                <motion.div
                  key={activeService._id || activeService.slug}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="min-w-0"
                >
                  <div className="bg-white p-5 md:p-7 xl:p-9">
                    {/* HEADER */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-5">
                      <div>
                        {/* <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-brand">
                          {getNumber(activeService, currentIndex)} / EXPLORE SOLUTIONS
                        </p> */}

                        <h3 className="mt-2 text-2xl font-medium tracking-tight text-ink md:text-3xl">
                          {activeService.title}
                        </h3>

                        {activeService.category && (
                          <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.15em] text-ink/40">
                            {activeService.category}
                          </p>
                        )}
                      </div>

                      {/* <span className="border border-ink/10 px-3 py-2 text-[9px] font-semibold uppercase tracking-wider text-ink/45">
                        {String(products.length).padStart(2, "0")} Solutions
                      </span> */}
                    </div>

                    {/* DATABASE DESCRIPTION */}
                    <p className="mt-5 max-w-2xl text-[12px] leading-7 text-ink/55">
                      {activeService.shortDescription ||
                        activeService.description}
                    </p>

                    {/* DATABASE PRODUCT GRID */}
                    {products.length > 0 ? (
                      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {products.map((product, index) => {
                          const title =
                            typeof product === "string"
                              ? product
                              : product.title;

                          const image =
                            getImage(product.image) ||
                            getImage(product.gallery?.[0]) ||
                            serviceImage;

                          const description =
                            product.description ||
                            getProductDescription(
                              title || "Solution",
                              activeService.title || "Commercial"
                            );

                          return (
                            <motion.article
                              key={product._id || product.slug || `${activeService.slug}-${index}`}
                              initial={{ opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.35,
                                delay: Math.min(index * 0.025, 0.3),
                              }}
                              className="group min-w-0 border border-ink/10 bg-[#FAF9F7] transition-colors duration-300 hover:border-brand/40"
                            >
                              <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE6DF]">
                                <img
                                  src={image}
                                  alt={title || activeService.title}
                                  loading="lazy"
                                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />

                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />

                                <span className="absolute bottom-3 left-3 text-[9px] font-bold uppercase tracking-[0.15em] text-white">
                                  {getNumber(activeService, currentIndex)} /{" "}
                                  {String(index + 1).padStart(2, "0")}
                                </span>
                              </div>

                              <div className="p-4 md:p-5">
                                <h4 className="text-[13px] font-semibold leading-5 text-ink transition-colors duration-300 group-hover:text-brand">
                                  {title}
                                </h4>

                                <p className="mt-2 text-[10px] leading-6 text-ink/55">
                                  {description}
                                </p>

                                <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-3">
                                  <span className="text-[8px] font-bold uppercase tracking-[0.14em] text-ink/35">
                                    PROPERTY TREAT
                                  </span>

                                  <FiArrowUpRight
                                    size={15}
                                    className="text-brand transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                  />
                                </div>
                              </div>
                            </motion.article>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="mt-6 text-sm text-ink/55">
                        No individual solutions have been added yet.
                      </p>
                    )}

                    {/* CTA */}
                    <div className="mt-8 border-t border-ink/10 pt-6">
                      <Link
                        href={`/contact?service=${encodeURIComponent(
                          activeService.slug || ""
                        )}&type=commercial`}
                        className="group inline-flex items-center gap-4 border-b border-brand pb-3 text-[10px] font-bold uppercase tracking-[0.15em] text-brand"
                      >
                        Enquire About This Service
                        <FiArrowUpRight
                          size={17}
                          className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* PREVIOUS / NEXT */}
            <div className="mt-8 flex items-center justify-between border-t border-ink/10 pt-6">
              <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-ink/40">
                {String(currentIndex + 1).padStart(2, "0")} /{" "}
                {String(commercialServices.length).padStart(2, "0")} SERVICES
              </p>

              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={commercialServices.length < 2}
                  onClick={() =>
                    setActiveTab(
                      (currentIndex - 1 + commercialServices.length) %
                        commercialServices.length
                    )
                  }
                  aria-label="Previous service"
                  className="flex h-10 w-10 items-center justify-center border border-ink/15 text-ink transition hover:border-brand hover:text-brand disabled:opacity-40"
                >
                  <FiArrowLeft />
                </button>

                <button
                  type="button"
                  disabled={commercialServices.length < 2}
                  onClick={() =>
                    setActiveTab(
                      (currentIndex + 1) % commercialServices.length
                    )
                  }
                  aria-label="Next service"
                  className="flex h-10 w-10 items-center justify-center bg-brand text-white transition hover:bg-[#A92D27] disabled:opacity-40"
                >
                  <FiArrowUpRight />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

// ==========================================
// COMMERCIAL BEFORE & AFTER
// Replace these paths with matched project photos.
// ==========================================

const commercialComparisons = [
  {
    title: "Commercial Interior Upgrade",
    category: "GLASS & PRIVACY FILM",
    before: "/images/commercial/before1.webp",
    after: "/images/commercial/after1.webp",
    description:
      "Show how commercial window film can change the appearance and privacy of a storefront.",
  },
  {
    title: "Storefront Glass Transformation",
    category: "INTERIOR CUSTOMIZATION",
    before: "/images/commercial/before.webp",
    after: "/images/commercial/after.webp",
    description:
      "Compare a commercial interior before and after surface customization and finishing.",
  },
];

function CommercialBeforeAfter() {
  const [active, setActive] = useState(0);
  const [position, setPosition] = useState(50);

  const item = commercialComparisons[active];

  return (
    <section className="bg-white px-5 py-16 md:px-12 md:py-24 lg:px-24 xl:px-40">
      <div className="mx-auto max-w-[1500px]">
        <Fade>
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <SectionLabel>SEE THE DIFFERENCE</SectionLabel>

              <h2 className="text-3xl font-medium tracking-[-0.05em] text-ink md:text-5xl">
                Before <span className="text-brand">&</span> After.
              </h2>
            </div>

            <p className="max-w-sm text-[13px] leading-7 text-ink/55">
              Explore how thoughtful installations and property upgrades can
              transform commercial spaces.
            </p>
          </div>
        </Fade>

        <div className="mb-7 flex flex-wrap gap-2">
          {commercialComparisons.map((comparison, index) => (
            <button
              key={comparison.title}
              type="button"
              onClick={() => {
                setActive(index);
                setPosition(50);
              }}
              className={`border px-4 py-3 text-[10px] font-bold uppercase tracking-[0.12em] transition ${
                active === index
                  ? "border-brand bg-brand text-white"
                  : "border-ink/15 text-ink/55 hover:border-brand hover:text-brand"
              }`}
            >
              {comparison.title}
            </button>
          ))}
        </div>

        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid gap-8 lg:grid-cols-[1.4fr_0.6fr]"
        >
          {/* IMAGE COMPARISON */}
          <div>
            <div className="relative aspect-[4/3] overflow-hidden bg-[#E7E3DC] sm:aspect-[16/10]">
              {/* BEFORE - LEFT */}
              <img
                src={item.before}
                alt={`${item.title} - before`}
                className="absolute inset-0 h-full w-full object-cover"
              />

              {/* AFTER - RIGHT */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{
                  clipPath: `inset(0 0 0 ${position}%)`,
                }}
              >
                <img
                  src={item.after}
                  alt={`${item.title} - after`}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>

              {/* DIVIDER */}
              <div
                className="pointer-events-none absolute bottom-0 top-0 z-[2] w-[2px] bg-white"
                style={{ left: `${position}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-brand text-white shadow-lg">
                  <span className="text-lg">↔</span>
                </div>
              </div>

              {/* LABELS */}
              <span className="absolute left-4 top-4 z-[3] bg-black/65 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-white">
                Before
              </span>

              <span className="absolute right-4 top-4 z-[3] bg-black/65 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-white">
                After
              </span>

              {/* RANGE */}
              <input
                type="range"
                min="0"
                max="100"
                value={position}
                onChange={(e) => setPosition(Number(e.target.value))}
                aria-label="Drag to compare before and after"
                className="absolute inset-0 z-[4] h-full w-full cursor-ew-resize opacity-0"
              />
            </div>

            <div className="mt-4 flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-ink/40">
                Drag to compare
              </p>

              <p className="text-[10px] font-semibold text-brand">
                {position}% / 100%
              </p>
            </div>
          </div>

          {/* PROJECT INFORMATION */}
          <div className="flex flex-col justify-center lg:pl-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand">
              {item.category}
            </p>

            <h3 className="mt-4 text-2xl font-medium tracking-tight text-ink md:text-3xl">
              {item.title}
            </h3>

            <p className="mt-4 text-[13px] leading-7 text-ink/55">
              {item.description}
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex w-fit items-center gap-4 border-b border-brand pb-3 text-[10px] font-bold uppercase tracking-[0.15em] text-brand"
            >
              Discuss Your Project
              <FiArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ==========================================
// FINAL CTA
// ==========================================

function CommercialCTA() {
  return (
    <section className="bg-[#F7F6F3] px-5 py-16 md:px-12 md:py-20 lg:px-24 xl:px-40">
      <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-7 sm:flex-row sm:items-center">
        <div>
          <SectionLabel>YOUR COMMERCIAL SPACE, REIMAGINED</SectionLabel>

          <h2 className="text-3xl font-medium tracking-[-0.04em] text-ink md:text-4xl">
            Different specialties. One destination.
          </h2>

          <p className="mt-3 max-w-xl text-[13px] leading-7 text-ink/55">
            From security and automation to branding, glass protection and
            property care, let's bring your commercial property needs together.
          </p>
        </div>

        <Link
          href="/contact"
          className="group inline-flex w-fit shrink-0 items-center gap-4 bg-brand px-7 py-5 text-[11px] font-bold uppercase tracking-[0.15em] text-white transition hover:bg-[#A92D27]"
        >
          Get in Touch
          <FiArrowUpRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      </div>
    </section>
  );
}

// ==========================================
// MAIN PAGE
// ==========================================

export default function CommercialContent({
  services = [],
  loadError = false,
}) {
  return (
    <main className="bg-white">
      <CommercialHero />

      <CommercialTabs
        services={services}
        loadError={loadError}
      />

      <CommercialBeforeAfter />
      <CommercialCTA />
    </main>
  );
}


// export default function CommercialPage() {
//   return (
//     <main className="bg-white">
//       <CommercialHero />
//       <CommercialTabs />
//       <CommercialBeforeAfter />
//       <CommercialCTA />
//     </main>
//   );
// }
