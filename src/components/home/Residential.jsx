
"use client";

import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

import SmartImage from "../ui/SmartImage";
import MaskedHeading from "./MaskedHeading";
import Fade from "../ui/Fade";

const DEFAULT_PANELS = [
  {
    heading: "Residential Solutions",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
    buttonText: "Explore Residential",
    buttonLink: "/services",
  },
  {
    heading: "Commercial Solutions",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=90",
    buttonText: "Explore Commercial",
    buttonLink: "/services/commercial-solutions",
  },
];

// Static section heading content
const SECTION_CONTENT = {
  eyebrow: "RESIDENTIAL & COMMERCIAL",
  heading: "Spaces made smarter.",
  video: "/reel.mp4",
  videoPoster: "/images/hero-1.jpg",
  description:
    "Thoughtful technology and design for better living and working spaces.",
};

function Panel({ heading, image, buttonText, buttonLink, index }) {
  return (
    <Fade
      y={35}
      delay={index * 0.12}
      className="group relative min-h-[36rem] flex-1 overflow-hidden bg-navy transition-[flex-grow] duration-700 ease-out lg:min-h-[46rem] lg:hover:flex-[1.2]"
    >
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <SmartImage
          src={image}
          alt={heading}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="scale-100 transition-transform duration-[1400ms] ease-out group-hover:scale-105"
        />
      </div>

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/5" />

      {/* Bottom Content Gradient */}
      <div className="absolute inset-x-0 bottom-0 h-[75%] bg-gradient-to-t from-black/90 via-black/45 to-transparent" />

      {/* Content */}
      <div className="relative flex min-h-[36rem] flex-col justify-end p-6 text-white sm:p-9 md:min-h-[40rem] md:p-12 lg:min-h-[46rem] lg:p-14">
        <h3 className="max-w-2xl font-display text-4xl font-bold leading-[0.95] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
          {heading}
        </h3>

        <div className="mt-8">
          <Link
            href={buttonLink || "/services"}
            className="group/link inline-flex items-center gap-5 border-b border-white/50 pb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-white"
          >
            {buttonText || "Explore"}

            <FiArrowUpRight
              size={19}
              className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </Fade>
  );
}

export default function ResidentialCommercial({ settings = {} }) {
  const panels =
    Array.isArray(settings.panels) && settings.panels.length
      ? settings.panels
      : DEFAULT_PANELS;

  return (
    <section className="overflow-hidden bg-paper py-24 md:py-36">

      {/* Static Section Heading */}
      <div className="mx-auto mb-16 max-w-[1500px] px-5 sm:px-8 md:mb-24 md:px-12">
        <div className="mb-8">
          <p className="mb-7 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-brand  ">
            {SECTION_CONTENT.eyebrow}
          </p>

          <MaskedHeading
            text={SECTION_CONTENT.heading}
            mediaType="video"
            src={SECTION_CONTENT.video}
            poster={SECTION_CONTENT.videoPoster}
            fillScale={1.3}
            parallax={30}
            reveal="scale"
            trigger="view"
            spotlight
            spotlightRadius={180}
            outline
          />
        </div>

        {/* <Fade>
          <p className="max-w-lg text-sm leading-8 text-ink/60 md:text-base">
            {SECTION_CONTENT.description}
          </p>
        </Fade> */}
      </div>

      {/* Dynamic Residential / Commercial Panels */}
      <div className="flex flex-col lg:flex-row">
        {panels.slice(0, 2).map((panel, index) => (
          <Panel
            key={index}
            index={index}
            heading={panel.heading}
            image={panel.image}
            buttonText={panel.buttonText}
            buttonLink={panel.buttonLink}
          />
        ))}
      </div>
    </section>
  );
}


// "use client";

// import Link from "next/link";
// import { FiArrowUpRight } from "react-icons/fi";

// import SmartImage from "../ui/SmartImage";
// import MaskedHeading from "./MaskedHeading";
// import Fade from "../ui/Fade";


// function Panel({ title, image, alt, href, cta, index, tone, eyebrow  }) {
//   const dark = tone === "dark";

//   return (
//     <Fade
//       y={35}
//       delay={index * 0.12}
//       className="group relative min-h-[36rem] flex-1 overflow-hidden bg-navy transition-[flex-grow] duration-700 ease-out lg:min-h-[46rem] lg:hover:flex-[1.2]"
//     >
//       {/* Background Image */}
//       <div className="absolute inset-0 overflow-hidden">
//         <SmartImage
//           src={image}
//           alt={alt}
//           sizes="(min-width: 1024px) 50vw, 100vw"
//           className="scale-100 transition-transform duration-[1400ms] ease-out group-hover:scale-105"
//         />
//       </div>

//       {/* Dark Gradient Overlay */}
//       <div
//         className={`absolute inset-0 transition-opacity duration-700 ${
//           dark
//             ? "bg-gradient-to-t from-black via-black/55 to-black/5"
//             : "bg-gradient-to-t from-black via-black/55 to-black/5"
//         }`}
//       />

//       {/* Bottom Content Gradient */}
//       <div className="absolute inset-x-0 bottom-0 h-[75%] bg-gradient-to-t from-black/90 via-black/45 to-transparent" />

//       {/* Content */}
//       <div className="relative flex min-h-[36rem] flex-col justify-end p-6 text-white sm:p-9 md:min-h-[40rem] md:p-12 lg:min-h-[46rem] lg:p-14">

//         <Fade>
//           <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.3em] text-white/65">
//            {eyebrow || `${String(index + 1).padStart(2, "0")} / Solutions`}
//             {/* {dark ? "01 / Residential" : "02 / Commercial"} */}
//           </p>
//         </Fade>

//         <h3 className="max-w-2xl font-display text-4xl font-bold leading-[0.95] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
//           {title}
//         </h3>

//         {/* Page Link */}
//         <div className="mt-8">
//           <Link
//             href={href}
//             className="group/link inline-flex items-center gap-5 border-b border-white/50 pb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-white"
//           >
//             {cta}

//             <FiArrowUpRight
//               size={19}
//               className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
//             />
//           </Link>
//         </div>
//       </div>
//     </Fade>
//   );
// }

// export default function ResidentialCommercial({ settings = {} }) {


// const DEFAULT_RESIDENTIAL = {
//   eyebrow: "RESIDENTIAL & COMMERCIAL",
//   heading: "Spaces made smarter.",
//   video: "/reel.mp4",
//   videoPoster: "/images/hero-1.jpg",
//   description:
//     "Thoughtful technology and design for better living and working spaces.",
//   panels: [
//     {
//       eyebrow: "01 / Residential",
//       title: "Residential Solutions",
//       image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90",
//       alt: "Modern residential architecture",
//       href: "/services",
//       cta: "Explore residential",
//       tone: "dark",
//       enabled: true,
//     },
//     {
//       eyebrow: "02 / Commercial",
//       title: "Commercial Solutions",
//       image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=90",
//       alt: "Modern commercial architecture",
//       href: "/services/commercial-solutions",
//       cta: "Explore commercial",
//       tone: "red",
//       enabled: true,
//     },
//   ],
//   bottomStatement: "One partner. Every detail considered.",
//   bottomLinkText: "Explore all solutions",
//   bottomLink: "/services",
// };

// const data = {
//   ...DEFAULT_RESIDENTIAL,
//   ...settings,
// };

// const panels = Array.isArray(data.panels)
//   ? data.panels.filter((panel) => panel.enabled !== false)
//   : [];

//   return (
//     <section className="overflow-hidden bg-paper py-24 md:py-36">

//       {/* Section Heading */}
//       <div className="mx-auto mb-16 max-w-[1500px] px-5 sm:px-8 md:mb-24 md:px-12">

//         <div className="mb-8">
//           <p className="mb-7 text-[10px] font-bold uppercase tracking-[0.3em] text-brand">
//          {data.eyebrow}   {/* RESIDENTIAL & COMMERCIAL */}
//           </p>

//         <MaskedHeading
//   text={data.heading}
//   mediaType="video"
//   src={data.video}
//   poster={data.videoPoster}
//   fillScale={1.3}
//   parallax={30}
//   reveal="scale"
//   trigger="view"
//   spotlight
//   spotlightRadius={180}
//   outline
// />
//         </div>

//         <Fade>
//           <p className="max-w-lg text-sm leading-8 text-ink/60 md:text-base">
//            {data.description}
//             {/* Thoughtful technology and design for better living
//             and working spaces. */}
//           </p>
//         </Fade>
//       </div>

//       {/* Residential / Commercial Panels */}
//     <div className="flex flex-col lg:flex-row">
//   {panels.map((panel, index) => (
//     <Panel
//       key={`${panel.title}-${index}`}
//       index={index}
//       title={panel.title}
//       image={panel.image}
//       alt={panel.alt}
//       href={panel.href}
//       cta={panel.cta}
//       tone={panel.tone}
//       eyebrow={panel.eyebrow}
//     />
//   ))}
// </div>

//   {/* <div className="flex flex-col lg:flex-row">

//         <Panel
//           index={0}
//           title="Residential Solutions"
//           image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=90"
//           alt="Luxury modern residential architecture with landscaped surroundings"
//           href="/services"
//           cta="Explore residential"
//           tone="dark"
//         />

//         <Panel
//           index={1}
//           title="Commercial Solutions"
//           image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=90"
//           alt="Contemporary commercial building with modern glass architecture"
//           href="/services/commercial-solutions"
//           cta="Explore commercial"
//           tone="red"
//         />

//       </div> */}

//       {/* Bottom Statement */}
//       <div className="mx-auto mt-12 flex max-w-[1500px] flex-col gap-5 px-5 sm:px-8 md:mt-16 md:flex-row md:items-center md:justify-between md:px-12">

//         <p className="text-sm text-ink/50">
//           One partner. Every detail considered.
//         </p>

//         <Link
//           href="/services"
//           className="group inline-flex items-center gap-4 text-xs font-bold uppercase tracking-[0.18em] text-brand"
//         >
//           Explore all solutions

//           <FiArrowUpRight
//             size={18}
//             className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
//           />
//         </Link>

//       </div>
//     </section>
//   );
// }
