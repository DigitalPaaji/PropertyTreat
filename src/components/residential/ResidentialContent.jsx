
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiArrowUpRight,
  FiArrowLeft,
  FiCheck,
  FiMove,
} from "react-icons/fi";

import MaskedHeading from "../../components/home/MaskedHeading";
import Fade from "../../components/ui/Fade";

// ==========================================
// RESIDENTIAL SERVICE DATA
// Easy to update now, API-ready for later
// ==========================================

// const residentialServices = [
//   {
//     id: "security",
//     number: "01",
//     title: "Smart Security & Access",
//     category: "HOME SECURITY",
//     description:
//       "Smart security products that help monitor your home and control who can access it.",
//     image:
//       "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1400&q=85",
//     products: [
//       "CCTV Camera Installation",
//       "Video Doorbells",
//       "Fingerprint Smart Locks",
//       "Keypad Door Locks",
//       "Door & Window Sensors",
//       "Motion Sensors",
//       "Smart Garage Door Controllers",
//       "Alarm System Setup",
//       "Security Device Integration",
//     ],
//     applications: [
//       "Front doors & entrances",
//       "Driveways & garages",
//       "Indoor and outdoor monitoring",
//       "Doors and accessible windows",
//     ],
//   },
//   {
//     id: "films",
//     number: "02",
//     title: "Window Films & Glass Protection",
//     category: "WINDOW PROTECTION",
//     description:
//       "Improve privacy, reduce sunlight and add an extra layer of protection to residential glass.",
//     image:
//       "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
//     products: [
//       "Security Window Film",
//       "Safety Window Film",
//       "Privacy & Black Window Tint",
//       "Frosted Window Film",
//       "Decorative Window Film",
//       "Solar & Heat-Rejection Film",
//       "UV Protection Film",
//       "Anti-Glare Film",
//       "Balcony Glass Privacy Film",
//       "Mirror Safety Film",
//     ],
//     applications: [
//       "Living room windows",
//       "Bedroom windows",
//       "Bathroom glass",
//       "Balcony doors and glass",
//       "Interior glass partitions",
//     ],
//   },
//   {
//     id: "ppf",
//     number: "03",
//     title: "Surface Protection / PPF",
//     category: "SURFACE PROTECTION",
//     description:
//       "Transparent protective films for frequently used surfaces, countertops and appliances.",
//     image:
//       "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
//     products: [
//       "Countertop PPF",
//       "Kitchen Counter Protection",
//       "Quartz & Marble Protection",
//       "Dining Table Protection",
//       "Desk Protection Film",
//       "Vanity Protection Film",
//       "Fridge PPF",
//       "Appliance Protection Film",
//       "Cabinet Surface Protection",
//     ],
//     applications: [
//       "Kitchen countertops",
//       "Dining tables",
//       "Bathroom vanities",
//       "Work desks",
//       "Refrigerators and appliances",
//     ],
//   },
//   {
//     id: "wraps",
//     number: "04",
//     title: "Wraps & Surface Customization",
//     category: "INTERIOR CUSTOMIZATION",
//     description:
//       "Refresh existing surfaces with decorative vinyl wraps and updated finishes.",
//     image:
//       "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
//     products: [
//       "Kitchen Cabinet Wraps",
//       "Countertop Wraps",
//       "Fridge Wraps",
//       "Dishwasher Wraps",
//       "Appliance Wraps",
//       "Door Wraps",
//       "Wall Wraps",
//       "Feature Wall Vinyl",
//     ],
//     applications: [
//       "Kitchen cabinets",
//       "Kitchen appliances",
//       "Interior doors",
//       "Feature walls",
//       "Furniture and countertops",
//     ],
//   },
//   {
//     id: "blinds",
//     number: "05",
//     title: "Blinds & Window Coverings",
//     category: "WINDOW COVERINGS",
//     description:
//       "Window coverings designed to manage light, privacy and everyday comfort.",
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
//     ],
//     applications: [
//       "Bedroom windows",
//       "Living room windows",
//       "Kitchen windows",
//       "Home office windows",
//       "Large glass doors",
//     ],
//   },
//   {
//     id: "lighting",
//     number: "06",
//     title: "Smart Lighting",
//     category: "LIGHTING & AUTOMATION",
//     description:
//       "Lighting installations and smart controls for different areas of your home.",
//     image:
//       "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1400&q=85",
//     products: [
//       "LED Strip Lighting",
//       "Under-Cabinet Lighting",
//       "Staircase Lighting",
//       "TV Backlighting",
//       "Accent Lighting",
//       "Smart Switch Installation",
//       "Smart Dimmer Installation",
//       "Motion-Activated Lighting",
//     ],
//     applications: [
//       "Kitchen counters",
//       "Living room and TV areas",
//       "Staircases and hallways",
//       "Bedrooms",
//       "Display and feature areas",
//     ],
//   },
//   {
//     id: "audio",
//     number: "07",
//     title: "Audio & Entertainment",
//     category: "HOME ENTERTAINMENT",
//     description:
//       "Audio, TV and entertainment installations for connected and organized living spaces.",
//     image:
//       "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1400&q=85",
//     products: [
//       "Ceiling Speaker Installation",
//       "Wall Speaker Installation",
//       "Multi-Room Audio Setup",
//       "Soundbar Installation",
//       "TV Mounting",
//       "TV Setup",
//       "Home Audio Setup",
//       "Smart Speaker Setup",
//       "Cable Concealment",
//       "Wire Management",
//     ],
//     applications: [
//       "Living room entertainment",
//       "Bedrooms",
//       "Home theatre areas",
//       "Kitchen and dining areas",
//       "Multiple rooms",
//     ],
//   },
//   {
//     id: "smart-home",
//     number: "08",
//     title: "Smart Home & Connectivity",
//     category: "CONNECTED LIVING",
//     description:
//       "Connect and configure compatible home devices through your network and smart controls.",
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
//       "Smart Garage Integration",
//       "Device App Configuration",
//     ],
//     applications: [
//       "Whole-home Wi-Fi coverage",
//       "Smart lighting and switches",
//       "Smart locks and entry",
//       "Temperature controls",
//       "Connected home devices",
//     ],
//   },
//   {
//     id: "cleaning",
//     number: "09",
//     title: "Residential Property Care",
//     category: "GLASS & PROPERTY CARE",
//     description:
//       "Residential glass and window cleaning, including care for treated glass surfaces.",
//     image:
//       "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85",
//     products: [
//       "Interior Window Cleaning",
//       "Exterior Window Cleaning",
//       "Residential Window Cleaning",
//       "Film-Safe Glass Cleaning",
//       "Mirror Cleaning",
//     ],
//     applications: [
//       "Home windows",
//       "Glass doors",
//       "Balcony glass",
//       "Mirrors",
//       "Window film surfaces",
//     ],
//   },
// ];

// ==========================================
// BEFORE / AFTER — MATCHED PROJECT PHOTOS
// Add the before and after photos of the SAME space.
// Place these images inside public/images/residential/
// ==========================================

const comparisons = [
  {
    title: "Window Privacy & Security",
    category: "WINDOW FILM",
    before: "/images/residential/before.webp",
    after: "/images/residential/after.webp",
    description:
      "Compare the same window before and after privacy or security film installation.",
  }, 
  {
    title: "Ambient Lighting Upgrade",
    category: "AMBIENT LIGHTING",
    before: "/images/residential/before.webp",
    after: "/images/residential/afterlight.webp",
    description:
      "Explore how thoughtfully placed ambient lighting can change the atmosphere of a room.",
  },
];

// ==========================================
// HERO - MATCHING YOUR SERVICE HERO DESIGN
// ==========================================

function ResidentialHero() {
  const service = {
    title: "Residential Solutions",
    shortDescription:
      "Smart security, window films, surface protection, custom wraps, blinds, lighting and connected home installations. Explore practical solutions for every area of your home.",
    number: "01",
  };

  return (
    <section className="relative overflow-hidden bg-white px-5 pb-16 pt-32 text-ink md:px-12 md:pb-24 md:pt-40 lg:px-24 xl:px-40">
      <div className="mx-auto max-w-[1500px]">

        <Fade>
          <div className="mb-16 flex flex-wrap items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.18em] text-ink/40">
            <Link href="/" className="transition hover:text-brand">
              Home
            </Link>
            <span>/</span>
            <Link href="/residential" className="transition hover:text-brand">
              Services
            </Link>
            <span>/</span>
            <span className="text-brand">Residential</span>
          </div>
        </Fade>

        <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.65fr]">
          <div className="max-w-5xl">
            <MaskedHeading
              text={service.title + "."}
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
                {service.shortDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-4 border-b border-brand pb-3 text-[13px] font-bold uppercase tracking-[0.18em] text-brand transition hover:gap-6"
                >
                  Request a Quote
                  <FiArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                {/* <Link
                  href="/services"
                  className="group inline-flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.18em] text-ink/50 transition hover:text-brand"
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
// SECTION LABEL
// ==========================================

function SectionLabel({ children }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.2em] text-brand">
      <span className="h-px w-8 bg-brand" />
      {children}
    </p>
  );
}


// ==========================================
// RESIDENTIAL SERVICE SHOWCASE
// Featured services + vertical sidebar navigation
// ==========================================


const getProductDescription = (title, category) => {
  const name = title.toLowerCase();

  if (name.includes("cctv") || name.includes("camera")) {
    return "Monitor your property with strategically installed cameras and convenient viewing access.";
  }

  if (name.includes("doorbell")) {
    return "See and communicate with visitors through connected video doorbell technology.";
  }

  if (name.includes("lock") || name.includes("keypad") || name.includes("fingerprint")) {
    return "Manage entry with convenient keyless access and modern locking solutions.";
  }

  if (name.includes("sensor") || name.includes("alarm")) {
    return "Get alerts and added awareness when unexpected activity is detected.";
  }

  if (name.includes("film") || name.includes("tint")) {
    return "Improve privacy, reduce glare or help protect glass with professionally applied films.";
  }

  if (name.includes("ppf") || name.includes("protection")) {
    return "Help protect frequently used surfaces from scratches, spills and everyday wear.";
  }

  if (name.includes("wrap") || name.includes("vinyl")) {
    return "Refresh the appearance of existing surfaces with decorative vinyl finishes.";
  }

  if (name.includes("blind") || name.includes("shade")) {
    return "Control natural light and privacy with practical manual or motorized window coverings.";
  }

  if (name.includes("lighting") || name.includes("led")) {
    return "Add functional and decorative lighting to enhance the atmosphere of your space.";
  }

  if (name.includes("speaker") || name.includes("audio") || name.includes("sound")) {
    return "Create a connected listening experience with professionally installed audio solutions.";
  }

  if (name.includes("wifi") || name.includes("router") || name.includes("network")) {
    return "Improve connectivity and bring your property's connected devices together.";
  }

  if (name.includes("sign") || name.includes("decal") || name.includes("sticker")) {
    return "Add clear identification, custom graphics and visual branding to your space.";
  }

  if (name.includes("cleaning")) {
    return "Keep glass and window surfaces clean, clear and presentable.";
  }

  return `A practical ${category.toLowerCase()} solution designed to improve your property's functionality and appearance.`;
};


// function ResidentialTabs() {
//   const [activeTab, setActiveTab] = useState(2);

//   const activeService = residentialServices[activeTab];

//   const selectService = (index) => {
//     setActiveTab(index);
//   };

//   return (
//     <section
//       id="residential-products"
//       className="scroll-mt-24 px-5 py-16 md:px-12 md:py-24 lg:px-24 xl:px-40"
//     >
//       <div className="mx-auto max-w-[1500px]">


//         {/* ALL RESIDENTIAL SERVICES */}
//         <div className="mb-8 border-t border-ink/10 pt-10">
//           <SectionLabel>COMPLETE SERVICE COLLECTION</SectionLabel>

//           <h3 className="text-2xl font-medium tracking-tight text-ink md:text-3xl">
//             Explore All Residential Solutions.
//           </h3>
//         </div>

//     {/* SIDEBAR + CONTENT */}

//   <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">

//   {/* LEFT SIDEBAR */}
//   <div className="relative lg:sticky lg:top-24 lg:self-start lg:z-20">
//     <aside className="h-fit border border-ink/10 bg-white p-4">

//       <div className="mb-4 flex items-center justify-between px-2">
//         <p className="text-xs font-bold uppercase tracking-[0.17em] text-ink/40">
//           Residential Services
//         </p>

//         <span className="text-xs text-ink/35">
//           {String(residentialServices.length).padStart(2, "0")}
//         </span>
//       </div>

//       <div className="grid grid-cols-2 gap-1 lg:grid-cols-1">
//         {residentialServices.map((service, index) => (
//           <button
//             key={service.id}
//             type="button"
//             onClick={() => selectService(index)}
//             aria-current={activeTab === index ? "true" : undefined}
//             className={`group flex min-h-[58px] items-center gap-3 px-3 py-3 text-left transition duration-300 ${
//               activeTab === index
//                 ? "bg-brand text-white"
//                 : "text-ink/60 hover:bg-[#F7F6F3] hover:text-brand"
//             }`}
//           >
//             <span
//               className={`text-xs font-bold ${
//                 activeTab === index
//                   ? "text-white/60"
//                   : "text-ink/30"
//               }`}
//             >
//               {service.number}
//             </span>

//             <span className="flex-1 text-[13px] font-semibold leading-4">
//               {service.title}
//             </span>

//             <FiArrowUpRight
//               size={14}
//               className={`shrink-0 transition-transform ${
//                 activeTab === index
//                   ? "translate-x-0 text-white"
//                   : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
//               }`}
//             />
//           </button>
//         ))}
//       </div>
//     </aside>
//   </div>


//  <div className="min-w-0">

//  {/* ACTIVE SERVICE CONTENT */}
// <motion.div
//   key={activeService.id || activeService.slug}
//   initial={{ opacity: 0, y: 15 }}
//   animate={{ opacity: 1, y: 0 }}
//   transition={{ duration: 0.4 }}
//   className="min-w-0"
// >
//   {/*
//     Supports both:
//     services: [{ title, image }]
//     products: ["Product 1", "Product 2"]
//   */}
//   {(() => {
//     const subServices =
//       activeService.services || activeService.products || [];

//     return (
//       <div className="flex flex-col bg-white p-5 md:p-7 xl:p-9">

//         {/* HEADER */}
//         <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-5">
//           <div>
//             <p className="text-[13px] font-bold uppercase tracking-[0.17em] text-brand">
//               {activeService.number} / EXPLORE SOLUTIONS
//             </p>

//             <h3 className="mt-2 text-2xl font-medium tracking-tight text-ink md:text-3xl">
//               {activeService.title}
//             </h3>
//           </div>

//           <span className="border border-ink/10 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-ink/45">
//             {String(subServices.length).padStart(2, "0")} Solutions
//           </span>
//         </div>

//         {/* DESCRIPTION */}
//         <p className="mt-5 max-w-2xl text-[14px] leading-7 text-ink/55">
//           {activeService.description ||
//             activeService.shortDescription}
//         </p>

//         {/* PRODUCT GRID */}
//         <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
//           {subServices.map((item, index) => {
//             const product =
//               typeof item === "string"
//                 ? { title: item }
//                 : item;

//             const productTitle = product.title || product.name;

//             const productImage =
//               product.image ||
//               product.thumbnail ||
//               activeService.image;

//             const productDescription =
//               product.description ||
//               product.shortDescription ||
//               getProductDescription(
//                 productTitle,
//                 activeService.title
//               );

//             return (
//               <motion.article
//                 key={`${activeService.id || activeService.slug}-${index}`}
//                 initial={{ opacity: 0, y: 12 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{
//                   duration: 0.35,
//                   delay: Math.min(index * 0.04, 0.3),
//                 }}
//                 className="group min-w-0 border border-ink/10 bg-[#FAF9F7] transition-colors duration-300 hover:border-brand/40"
//               >
//                 {/* IMAGE */}
//                 <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE6DF]">
//                   <img
//                     src={productImage}
//                     alt={productTitle}
//                     loading="lazy"
//                     className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
//                   />


//                 </div>

//                 {/* CONTENT */}
//                 <div className="p-4 md:p-5">
//                   <h4 className="text-[13px] font-semibold leading-5 text-ink transition-colors duration-300 group-hover:text-brand">
//                     {productTitle}
//                   </h4>

//                   <p className="mt-2 text-[13px] leading-6 text-ink/55">
//                     {productDescription}
//                   </p>

              
//                 </div>
//               </motion.article>
//             );
//           })}
//         </div>

//         {/* EMPTY STATE */}
//         {subServices.length === 0 && (
//           <div className="mt-8 border border-dashed border-ink/15 p-8 text-center">
//             <p className="text-sm text-ink/50">
//               More solutions will be added soon.
//             </p>
//           </div>
//         )}

//         {/* CTA */}
//         <div className="mt-8 border-t border-ink/10 pt-6">
//           <Link
//             href={`/contact?service=${activeService.id || activeService.slug}`}
//             className="group inline-flex items-center gap-4 border-b border-brand pb-3 text-[13px] font-bold uppercase tracking-[0.15em] text-brand"
//           >
//             Enquire About This Service

//             <FiArrowUpRight
//               size={17}
//               className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
//             />
//           </Link>
//         </div>
//       </div>
//     );
//   })()}
// </motion.div>
//  </div>


//         </div>

//         {/* PREVIOUS / NEXT CONTROLS */}
//         <div className="mt-8 flex items-center justify-between border-t border-ink/10 pt-6">
//           <p className="text-xs font-semibold uppercase tracking-[0.15em] text-ink/40">
//             {String(activeTab + 1).padStart(2, "0")} /{" "}
//             {String(residentialServices.length).padStart(2, "0")} SERVICES
//           </p>

//           <div className="flex gap-2">
//             <button
//               type="button"
//               onClick={() =>
//                 setActiveTab(
//                   (prev) =>
//                     (prev - 1 + residentialServices.length) %
//                     residentialServices.length
//                 )
//               }
//               aria-label="Previous service"
//               className="flex h-10 w-10 items-center justify-center border border-ink/15 text-ink transition hover:border-brand hover:text-brand"
//             >
//               <FiArrowLeft />
//             </button>

//             <button
//               type="button"
//               onClick={() =>
//                 setActiveTab(
//                   (prev) => (prev + 1) % residentialServices.length
//                 )
//               }
//               aria-label="Next service"
//               className="flex h-10 w-10 items-center justify-center bg-brand text-white transition hover:bg-[#A92D27]"
//             >
//               <FiArrowUpRight />
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// ==========================================
// BEFORE & AFTER COMPARISON
// Matched photographs from the same project
// ==========================================



function ResidentialTabs({ services = [], loadError = false }) {
  const [activeTab, setActiveTab] = useState(0);

  const residentialServices = services.filter(
    (service) =>
      service.enabled !== false &&
      service.residential === true
  );

  const count = residentialServices.length;
  const activeService =
    residentialServices[activeTab] || residentialServices[0];

  const subServices = Array.isArray(activeService?.services)
    ? activeService.services
        .filter((item) => item && item.enabled !== false)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    : [];

  const changeTab = (direction) => {
    if (!count) return;

    setActiveTab((prev) => (prev + direction + count) % count);
  };

  return (
    <section
      id="residential-products"
      className="scroll-mt-24 px-5 py-16 md:px-12 md:py-24 lg:px-24 xl:px-40"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-8 border-t border-ink/10 pt-10">
          <SectionLabel>COMPLETE SERVICE COLLECTION</SectionLabel>

          <h2 className="text-2xl font-medium tracking-tight text-ink md:text-3xl">
            Explore All Residential Solutions.
          </h2>
        </div>

        {!activeService ? (
          <div className="border border-dashed border-ink/15 p-8">
            <p className="text-sm text-ink/60">
              {loadError
                ? "Unable to load residential services right now. Please try again later."
                : "No residential services have been published yet."}
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[280px_minmax(0,1fr)]">
              {/* LEFT SIDEBAR */}
              <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
                <aside className="border border-ink/10 bg-white p-4">
                  <div className="mb-4 flex items-center justify-between px-2">
                    <p className="text-xs font-bold uppercase tracking-[0.17em] text-ink/40">
                      Residential Services
                    </p>

                    {/* <span className="text-xs text-ink/35">
                      {String(count).padStart(2, "0")}
                    </span> */}
                  </div>

                  <div className="grid grid-cols-2 gap-1 lg:grid-cols-1">
                    {residentialServices.map((service, index) => (
                      <button
                        key={service._id || service.slug}
                        type="button"
                        onClick={() => setActiveTab(index)}
                        aria-pressed={activeTab === index}
                        className={`group flex min-h-[58px] items-center gap-3 px-3 py-3 text-left transition duration-300 ${
                          activeTab === index
                            ? "bg-brand text-white"
                            : "text-ink/60 hover:bg-[#F7F6F3] hover:text-brand"
                        }`}
                      >
                        {/* <span
                          className={`text-xs font-bold ${
                            activeTab === index
                              ? "text-white/60"
                              : "text-ink/30"
                          }`}
                        >
                          {service.number ||
                            String(index + 1).padStart(2, "0")}
                        </span> */}

                        <span className="flex-1 text-[13px] font-semibold leading-4">
                          {service.title}
                        </span>

                        <FiArrowUpRight
                          size={14}
                          className={`shrink-0 transition-transform ${
                            activeTab === index
                              ? "text-white"
                              : "opacity-0 group-hover:opacity-100"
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
                  className="flex flex-col bg-white p-5 md:p-7 xl:p-9"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-5">
                    <div>
                      <p className="text-[13px] font-bold uppercase tracking-[0.17em] text-brand">
                        {/* {activeService.number ||
                          String(activeTab + 1).padStart(2, "0")}{" "} */}
                         EXPLORE SOLUTIONS
                      </p>

                      <h3 className="mt-2 text-2xl font-medium tracking-tight text-ink md:text-3xl">
                        {activeService.title}
                      </h3>
                    </div>

                    {/* <span className="border border-ink/10 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-ink/45">
                      {String(subServices.length).padStart(2, "0")} Solutions
                    </span> */}
                  </div>

                  {(activeService.description ||
                    activeService.shortDescription) && (
                    <p className="mt-5 max-w-2xl whitespace-pre-line text-[14px] leading-7 text-ink/55">
                      {activeService.description ||
                        activeService.shortDescription}
                    </p>
                  )}

                  {subServices.length > 0 ? (
                    <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                      {subServices.map((product, index) => {
                        const title = product.title;

                        const image =
                          product.image ||
                          activeService.images?.main ||
                          activeService.image ||
                          activeService.hero?.image;

                        const description =
                          product.description ||
                          getProductDescription(
                            title,
                            activeService.title
                          );

                        return (
                          <motion.article
                            key={product._id || product.slug || index}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.35,
                              delay: Math.min(index * 0.04, 0.3),
                            }}
                            className="group min-w-0 border border-ink/10 bg-[#FAF9F7] transition-colors duration-300 hover:border-brand/40"
                          >
                            <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE6DF]">
                              {image ? (
                                <img
                                  src={image}
                                  alt={title}
                                  loading="lazy"
                                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                              ) : (
                                <div className="flex h-full items-center justify-center text-xs text-ink/40">
                                  Image coming soon
                                </div>
                              )}
                            </div>

                            <div className="p-4 md:p-5">
                              <h4 className="text-[13px] font-semibold leading-5 text-ink transition-colors duration-300 group-hover:text-brand">
                                {title}
                              </h4>

                              <p className="mt-2 text-[13px] leading-6 text-ink/55">
                                {description}
                              </p>
                            </div>
                          </motion.article>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="mt-8 border border-dashed border-ink/15 p-8 text-center">
                      <p className="text-sm text-ink/50">
                        More solutions will be added soon.
                      </p>
                    </div>
                  )}

                  <div className="mt-8 flex flex-wrap gap-6 border-t border-ink/10 pt-6">
                    <Link
                      href={`/contact?service=${encodeURIComponent(activeService.slug)}`}
                      className="group inline-flex items-center gap-4 border-b border-brand pb-3 text-[13px] font-bold uppercase tracking-[0.15em] text-brand"
                    >
                      Enquire About This Service
                      <FiArrowUpRight
                        size={17}
                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </Link>

                    <Link
                      href={`/services/${activeService.slug}`}
                      className="inline-flex items-center gap-2 pb-3 text-[13px] font-bold uppercase tracking-[0.15em] text-ink/60 hover:text-brand"
                    >
                      View Service
                      <FiArrowUpRight size={17} />
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* PREVIOUS / NEXT */}
            <div className="mt-8 flex items-center justify-between border-t border-ink/10 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-ink/40">
                {String(activeTab + 1).padStart(2, "0")} /{" "}
                {String(count).padStart(2, "0")} SERVICES
              </p>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => changeTab(-1)}
                  disabled={count < 2}
                  aria-label="Previous service"
                  className="flex h-10 w-10 items-center justify-center border border-ink/15 text-ink transition hover:border-brand hover:text-brand disabled:opacity-40"
                >
                  <FiArrowLeft />
                </button>

                <button
                  type="button"
                  onClick={() => changeTab(1)}
                  disabled={count < 2}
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




function BeforeAfter() {
  const [active, setActive] = useState(0);
  const [position, setPosition] = useState(50);

  const item = comparisons[active];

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

            <p className="max-w-sm text-[14px] leading-7 text-ink/55">
              Explore how different products and installations can
              transform the same space. Drag the slider to compare.
            </p>
          </div>
        </Fade>

        {/* PROJECT SELECTOR */}
        <div className="mb-7 flex flex-wrap gap-2">
          {comparisons.map((comparison, index) => (
            <button
              key={comparison.title}
              type="button"
              onClick={() => {
                setActive(index);
                setPosition(50);
              }}
              className={`border px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] transition ${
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

  {/* BEFORE - LEFT SIDE */}
  <img
    src={item.before}
    alt={`${item.title} - before installation`}
    className="absolute inset-0 h-full w-full object-cover"
  />

  {/* AFTER - RIGHT SIDE */}
  <div
    className="absolute inset-0 overflow-hidden"
    style={{
      clipPath: `inset(0 0 0 ${position}%)`,
    }}
  >
    <img
      src={item.after}
      alt={`${item.title} - after installation`}
      className="absolute inset-0 h-full w-full object-cover"
    />
  </div>

  {/* SLIDER DIVIDER */}
  <div
    className="pointer-events-none absolute bottom-0 top-0 z-[2] w-[2px] bg-white"
    style={{ left: `${position}%` }}
  >
    <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-brand text-white shadow-lg">
      <FiMove size={17} />
    </div>
  </div>

  {/* LABELS */}
  <span className="absolute left-4 top-4 z-[3] bg-black/65 px-3 py-2 text-xs font-bold uppercase tracking-wider text-white">
    Before
  </span>

  <span className="absolute right-4 top-4 z-[3] bg-black/65 px-3 py-2 text-xs font-bold uppercase tracking-wider text-white">
    After
  </span>

  {/* RANGE CONTROL */}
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
              <p className="text-xs font-semibold uppercase tracking-[0.13em] text-ink/40">
                Drag to compare
              </p>

              <p className="text-xs font-semibold text-brand">
                {position}% / 100%
              </p>
            </div>
          </div>

          {/* PROJECT INFORMATION */}
          <div className="flex flex-col justify-center lg:pl-5">
            <p className="text-[13px] font-bold uppercase tracking-[0.18em] text-brand">
              {item.category}
            </p>

            <h3 className="mt-4 text-2xl font-medium tracking-tight text-ink md:text-3xl">
              {item.title}
            </h3>

            <p className="mt-4 text-[14px] leading-7 text-ink/55">
              {item.description}
            </p>

            <div className="mt-8 border-t border-ink/10 pt-6">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.15em]">
                <span className="text-ink/45">Before</span>
                <span className="text-brand">After</span>
              </div>

              <div className="mt-3 h-[2px] w-full bg-ink/10">
                <div
                  className="h-full bg-brand transition-all"
                  style={{ width: `${position}%` }}
                />
              </div>
            </div>

            <Link
              href="/contact"
              className="mt-8 inline-flex w-fit items-center gap-4 border-b border-brand pb-3 text-[13px] font-bold uppercase tracking-[0.15em] text-brand"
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
// MAIN PAGE
// ==========================================

export default function ResidentialContent({
  services = [],
  loadError = false,
}) {
  return (
    <main className="overflow-x-clip bg-white">
      <ResidentialHero />

      <ResidentialTabs
        services={services}
        loadError={loadError}
      />

      <BeforeAfter />

      <section className="bg-[#F7F6F3] px-5 py-16 md:px-12 md:py-20 lg:px-24 xl:px-40">
        <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-7 sm:flex-row sm:items-center">
          <div>
            <SectionLabel>READY TO UPGRADE YOUR HOME?</SectionLabel>

            <h2 className="text-3xl font-medium tracking-[-0.04em] text-ink md:text-4xl">
              Let&apos;s plan your space.
            </h2>

            <p className="mt-3 text-[14px] text-ink/55">
              Tell us what you need and we&apos;ll help you get started.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex w-fit items-center gap-4 bg-brand px-7 py-5 text-[13px] font-bold uppercase tracking-[0.15em] text-white transition hover:bg-[#A92D27]"
          >
            Get in Touch
            <FiArrowUpRight className="text-lg transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </section>
    </main>
  );
}