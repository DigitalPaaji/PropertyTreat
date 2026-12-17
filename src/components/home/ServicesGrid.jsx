
"use client";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

import MaskedHeading from "./MaskedHeading";
import Fade from "../ui/Fade";



export default function ServicesGrid() {
  

  return (
    <section
      id="services"
      className="bg-paper px-5 py-28 sm:px-8 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1500px]">

        {/* Heading */}
        <div className="mb-24 grid gap-12 lg:mb-36 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="mb-8 text-[10px] font-bold uppercase tracking-[0.3em] text-brand">
              WHAT WE DO
            </p>

            <MaskedHeading
              text="Designed in the details"
              mediaType="video"
              src="/reel.mp4"
              poster="/images/hero-1.jpg"
              fillScale={1.3}
              parallax={34}
              reveal="scale"
              trigger="view"
              spotlight
              spotlightRadius={180}
              outline
            />
            
          </div>

          <div className="flex items-end lg:col-span-4 lg:pb-3">
            <Fade>
              <p className="max-w-[320px] text-sm leading-8 text-ink/60 md:text-base">
                Thoughtful solutions for the spaces you live and work in.
                From protection to automation, we bring everything together.
              </p>
            </Fade>
          </div>
        </div>

    
        {/* Bottom */}
        <div className="flex flex-col gap-6 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink/50">
            One partner. Every detail considered.
          </p>

          {/* <Link
            href="/services"
            className="group inline-flex items-center gap-4 text-xs font-bold uppercase tracking-[0.18em] text-brand"
          >
            Explore all services
            <FiArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link> */}
        </div>

      </div>
    </section>
  );
}


// "use client";

// import { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";

// import { gsap } from "../../lib/gsap";
// import { services as defaultServices } from "@/data/services";

// import MaskedHeading from "./MaskedHeading";
// import SmartImage from "../ui/SmartImage";
// import Fade from "../ui/Fade";

// const IMAGES = [
//   "/images/hero-1.jpg",
//   "/images/hero-2.jpg",
// ];

// export default function ServicesGrid({ services = defaultServices }) {
//   const section = useRef(null);
//   const preview = useRef(null);

//   const [active, setActive] = useState(0);
//   const [hovering, setHovering] = useState(false);

//   if (!services?.length) return null;

//   // Floating image preview following cursor on desktop
//   useEffect(() => {
//     const el = preview.current;
//     const wrap = section.current;

//     if (!el || !wrap) return;

//     const mm = gsap.matchMedia();

//     mm.add(
//       "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
//       () => {
//         gsap.set(el, {
//           xPercent: -50,
//           yPercent: -50,
//         });

//         const xTo = gsap.quickTo(el, "x", {
//           duration: 0.6,
//           ease: "power3.out",
//         });

//         const yTo = gsap.quickTo(el, "y", {
//           duration: 0.6,
//           ease: "power3.out",
//         });

//         const move = (e) => {
//           const rect = wrap.getBoundingClientRect();

//           xTo(e.clientX - rect.left + 220);
//           yTo(e.clientY - rect.top);
//         };

//         wrap.addEventListener("pointermove", move);

//         return () => {
//           wrap.removeEventListener("pointermove", move);
//         };
//       }
//     );

//     return () => mm.revert();
//   }, []);

//   return (
//     <section
//       ref={section}
//       id="services"
//       className="relative overflow-hidden bg-paper px-5 py-24 md:px-10 md:py-32"
//     >
//       <div className="mx-auto max-w-[1600px]">

//         {/* Section Heading */}
//         <div className="mb-16 grid gap-6 md:mb-24 lg:grid-cols-12">
//           <div className="lg:col-span-8">
//             <p className="mb-7 text-xs font-black tracking-[0.3em] text-brand">
//               RESIDENTIAL &amp; COMMERCIAL SERVICES
//             </p>

//            <div className="relative py-10 md:py-16">
//           <MaskedHeading
//             text="Designed in the details"
//             mediaType="video"
//             src="/reel.mp4"
//             poster="/images/hero-1.jpg"
//             fillScale={1.3}
//             parallax={34}
//             reveal="scale"
//             trigger="view"
//             spotlight
//             spotlightRadius={180}
//             outline
//           />
//         </div>

//           </div>

//           <Fade className="self-end lg:col-span-4">
//             <p className="max-w-sm text-sm leading-7 text-ink/65 md:text-base">
//               Pick one service or combine several. From smart security
//               to refined finishes and complete property care, every
//               solution is brought together under one roof.
//             </p>
//           </Fade>
//         </div>

//         {/* Services List */}
//         <ul
//           className="border-t border-ink/15"
//           onPointerEnter={() => setHovering(true)}
//           onPointerLeave={() => setHovering(false)}
//         >
//           {services.map((service, index) => {
//             const image =
//               service.image || IMAGES[index % IMAGES.length];

//             return (
//               <li
//                 key={service._id || service.slug || index}
//                 className="border-b border-ink/15"
//               >
//                 <Fade
//                   y={14}
//                   delay={Math.min(index * 0.03, 0.2)}
//                 >
//                   <Link
//                     href={`/services/${service.slug}`}
//                     onPointerEnter={() => {
//                       setActive(index);
//                       setHovering(true);
//                     }}
//                     onFocus={() => {
//                       setActive(index);
//                       setHovering(true);
//                     }}
//                     onBlur={() => setHovering(false)}
//                     className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-2 py-6 transition-all duration-500 md:py-8 lg:grid-cols-12 lg:gap-x-8 lg:hover:pl-6"
//                   >
                
//                     {/* Service Title */}
//                     <span className="lg:col-span-5">
//                       <span className="block font-display text-xl font-bold leading-tight tracking-tight text-ink transition-colors duration-300 group-hover:text-brand sm:text-2xl md:text-4xl">
//                         {service.title}
//                       </span>

//                       <span className="mt-2 block text-xs font-bold uppercase tracking-[0.18em] text-brand lg:hidden">
//                         {service.pillar || "PROPERTY SOLUTIONS"}
//                       </span>
//                     </span>

//                     {/* Mobile Image */}
//                     <span className="relative block h-16 w-16 overflow-hidden rounded-lg lg:hidden">
//                       <SmartImage
//                         src={image}
//                         alt={service.imageAlt || service.title}
//                         sizes="64px"
//                       />
//                     </span>

//                     {/* Pillar */}
//                     <span className="hidden text-xs font-bold uppercase tracking-[0.15em] text-brand lg:col-span-1 lg:block">
//                       {service.pillar || "SOLUTIONS"}
//                     </span>

//                     {/* Description */}
//                     <span className="col-span-3 max-w-lg text-sm leading-7 text-ink/60 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:pr-4">
//                       {service.blurb}
//                     </span>
//                   </Link>
//                 </Fade>
//               </li>
//             );
//           })}
//         </ul>

//         {/* Bottom CTA */}
//         <div className="mt-12 flex flex-col justify-between gap-6 border-t border-ink/15 pt-8 md:mt-16 md:flex-row md:items-center">
//           <p className="text-sm font-semibold text-ink/60">
//             One partner. Multiple solutions. Better properties.
//           </p>

//           <Link
//             href="/services"
//             className="group inline-flex items-center gap-4 text-xs font-black tracking-[0.18em] text-brand transition-all duration-300 hover:gap-7"
//           >
//             VIEW ALL SERVICES

//             <FiArrowRight
//               size={19}
//               className="transition-transform duration-300 group-hover:translate-x-2"
//             />
//           </Link>
//         </div>
//       </div>

//       {/* Desktop Cursor-Following Image Preview */}
//       <div
//         ref={preview}
//         aria-hidden="true"
//         className={`pointer-events-none absolute left-0 top-0 z-20 hidden aspect-[4/5] w-72 overflow-hidden rounded-xl shadow-2xl transition-opacity duration-300 lg:block ${
//           hovering ? "opacity-100" : "opacity-0"
//         }`}
//       >
//         {services.map((service, index) => {
//           const image =
//             service.image || IMAGES[index % IMAGES.length];

//           return (
//             <div
//               key={service._id || service.slug || index}
//               className={`absolute inset-0 transition-opacity duration-500 ${
//                 index === active ? "opacity-100" : "opacity-0"
//               }`}
//             >
//               <SmartImage
//                 src={image}
//                 alt=""
//                 sizes="288px"
//               />
//             </div>
//           );
//         })}
//       </div>
//     </section>
//   );
// }
