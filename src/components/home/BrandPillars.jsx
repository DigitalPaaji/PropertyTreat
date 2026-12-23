"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "../../lib/gsap";
import { useSiteData } from "@/context/SiteDataContext";
import { useMemo } from "react";
import {
  FiLayers,
  FiLock,
  FiShield,
  FiZap,
} from "react-icons/fi";

const themes = {
  protect: {
    panel: "bg-[#EAE5DC]",
    word: "text-[#172C2B]",
    muted: "text-[#465650]",
    rule: "border-[#172C2B]/20",
    link: "text-[#263E38]",
    accent: "text-[#A44736]",
    tag: "border-[#263E38]/25 text-[#263E38]",
    number: "text-[#172C2B]/10",
    icon: FiShield,
  },

  secure: {
    panel: "bg-[#DCE2DF]",
    word: "text-[#172B32]",
    muted: "text-[#46565B]",
    rule: "border-[#172B32]/20",
    link: "text-[#263F49]",
    accent: "text-[#A44736]",
    tag: "border-[#172B32]/25 text-[#263F49]",
    number: "text-[#172B32]/10",
    icon: FiLock,
  },

  style: {
    panel: "bg-[#E8E1D8]",
    word: "text-[#302820]",
    muted: "text-[#62574C]",
    rule: "border-[#302820]/20",
    link: "text-[#514033]",
    accent: "text-[#A44736]",
    tag: "border-[#514033]/25 text-[#514033]",
    number: "text-[#302820]/10",
    icon: FiLayers,
  },

  automate: {
    panel: "bg-[#E5DCD1]",
    word: "text-[#292721]",
    muted: "text-[#5B5146]",
    rule: "border-[#292721]/20",
    link: "text-[#42362C]",
    accent: "text-[#A44736]",
    tag: "border-[#42362C]/25 text-[#42362C]",
    number: "text-[#292721]/10",
    icon: FiZap,
  },
};

export default function BrandPillars({ settings = {} }) {
  const section = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);

  const [horizontal, setHorizontal] = useState(false);
  const [activeSlides, setActiveSlides] = useState({});

  const {
    pillars,
    pillarsLoading,
    pillarsError,
  } = useSiteData();

const pillarList = useMemo(
  () => (Array.isArray(pillars) ? pillars : []),
  [pillars]
);

  // Automatic image slideshow
  useEffect(() => {
    if (!pillarList.length) return;

    const interval = setInterval(() => {
      setActiveSlides((previous) => {
        const next = { ...previous };

        pillarList.forEach((pillar) => {
          const images = Array.isArray(pillar.images)
            ? pillar.images
            : [];

          if (images.length > 1) {
            next[pillar.id] =
              ((previous[pillar.id] || 0) + 1) % images.length;
          }
        });

        return next;
      });
    }, 1800);

    return () => clearInterval(interval);
  }, [pillarList]);

  // Desktop horizontal scroll enhancement
  useEffect(() => {
    const mq = window.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)"
    );

    const apply = () => setHorizontal(mq.matches);

    apply();
    mq.addEventListener("change", apply);

    return () => mq.removeEventListener("change", apply);
  }, []);

  // GSAP pinned horizontal scrolling
  // Layout effect: cleanup must unpin BEFORE React removes the DOM
  useLayoutEffect(() => {
    if (
      !horizontal ||
      !pillarList.length ||
      !section.current ||
      !track.current
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      const dist = () =>
        Math.max(
          0,
          track.current.scrollWidth - window.innerWidth
        );

      gsap.to(track.current, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          pin: true,
          scrub: 0.6,
          start: "top top",
          end: () => "+=" + dist(),
          invalidateOnRefresh: true,

          onUpdate: (self) => {
            if (bar.current) {
              bar.current.style.transform =
                `scaleX(${self.progress})`;
            }
          },
        },
      });
    }, section);

    return () => ctx.revert();
  }, [horizontal, pillarList.length]);

  if (pillarsLoading) {
    return (
      <section className="flex min-h-[50vh] items-center justify-center">
        <p className="text-sm text-[#77716C]">
          Loading property solutions...
        </p>
      </section>
    );
  }

  if (pillarsError) {
    return (
      <section className="flex min-h-[30vh] items-center justify-center">
        <p className="text-sm text-[#77716C]">
          Unable to load property solutions.
        </p>
      </section>
    );
  }

  if (!pillarList.length) {
    return null;
  }

  return (
    <div>
      <section
        ref={section}
        aria-label="Protect, Secure, Style, Automate"
        className={`relative ${
          horizontal ? "h-screen overflow-hidden" : ""
        }`}
      >
        <div
          ref={track}
          className={`flex ${
            horizontal
              ? "h-full w-max flex-row"
              : "flex-col"
          }`}
        >


        
          {pillarList.map((p, index) => {
            const t = themes[p.id] || themes.protect;

            const included = Array.isArray(p.services)
              ? p.services.filter(
                  (service) =>
                    service &&
                    typeof service === "object" &&
                    service.enabled !== false
                )
              : [];

            const images = Array.isArray(p.images)
              ? p.images.filter(Boolean)
              : [];

            const activeIndex =
              images.length > 0
                ? (activeSlides[p.id] || 0) % images.length
                : 0;

            const currentImage = images[activeIndex];

            return (
              <article
                key={p._id || p.id}
                className={`
                  relative flex flex-col justify-between
                  overflow-hidden px-5 py-16 md:px-10
                  ${t.panel}
                  ${
                    horizontal
                      ? "h-full w-screen shrink-0 py-16 lg:py-20"
                      : "min-h-[85svh] py-20"
                  }
                `}
              >
                {/* Top content */}
                <div className="relative z-10 flex items-start justify-between gap-6">
                  <p
                    className={`max-w-sm text-base leading-relaxed md:text-lg ${t.muted}`}
                  >
                    {p.text}
                  </p>

                  <span className={`text-xs tracking-[0.2em] ${t.muted}`}>
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(pillarList.length).padStart(2, "0")}
                  </span>
                </div>

                {/* Main content */}
                <div className="relative z-10 mt-16 grid items-end gap-10 lg:mt-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
                  {/* Heading and services */}
                  <div className="relative z-10">
                    <h2
                      className={`
                        font-display font-extrabold uppercase
                        leading-[0.8] tracking-tighter
                        text-[clamp(4rem,13vw,11rem)]
                        ${t.word}
                      `}
                    >
                      {p.name}
                    </h2>

                    <ul
                      className={`
                        mt-8 grid gap-x-8 gap-y-1
                        border-t pt-6 sm:grid-cols-2
                        lg:max-w-2xl
                        ${t.rule}
                      `}
                    >
                      {included.map((service) => (
                        <li key={service._id || service.slug}>
                          <Link
                            href={`/services/${service.slug}`}
                            className={`
                              u-link inline-block py-1.5
                              text-base font-semibold transition-opacity
                              hover:opacity-60 md:text-lg
                              ${t.link}
                            `}
                          >
                            {service.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Slideshow image */}
                  <div className="relative h-[380px] w-full overflow-hidden bg-[#D5D0C8] sm:h-[480px] lg:h-[min(68vh,620px)]">
                    {currentImage && (
                      <img
                        key={`${p.id}-${currentImage}`}
                        src={currentImage}
                        alt={`${p.name} property solutions`}
                        loading="eager"
                        className="pillar-slide absolute inset-0 h-full w-full object-cover"
                      />
                    )}

                    <div className="absolute inset-0 bg-black/10" />

                    <span className="absolute bottom-5 right-5 text-sm tracking-widest text-white">
                      PROPERTY TREAT /{" "}
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {images.length > 1 && (
                      <span className="absolute bottom-5 left-5 text-sm tracking-widest text-white">
                        {String(activeIndex + 1).padStart(2, "0")} /{" "}
                        {String(images.length).padStart(2, "0")}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Scroll progress */}
        {horizontal && (
          <div
            aria-hidden="true"
            className="absolute inset-x-10 bottom-8 h-px bg-current opacity-20"
          >
            <div
              ref={bar}
              className="h-[3px] origin-left -translate-y-px bg-brand"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        )}

        {/* Slideshow transition */}
        <style jsx>{`
          .pillar-slide {
            animation: pillarFade 1.1s ease both;
          }

          @keyframes pillarFade {
            from {
              opacity: 0;
              transform: scale(1.035);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .pillar-slide {
              animation: none;
            }
          }
        `}</style>
      </section>
    </div>
  );
}

// "use client";

// import { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import { gsap } from "../../lib/gsap";
// import { pillars } from "../data/pillars";
// import { services as defaultServices } from "../data/services";
// import { FiLayers, FiLock, FiShield, FiZap } from "react-icons/fi";

// const themes = {
//   protect: {
//     panel: "bg-[#EAE5DC]",
//     word: "text-[#172C2B]",
//     muted: "text-[#465650]",
//     rule: "border-[#172C2B]/20",
//     link: "text-[#263E38]",
//     accent: "text-[#A44736]",
//     tag: "border-[#263E38]/25 text-[#263E38]",
//     number: "text-[#172C2B]/10",
//     icon: FiShield,
//   },

//   secure: {
//     panel: "bg-[#DCE2DF]",
//     word: "text-[#172B32]",
//     muted: "text-[#46565B]",
//     rule: "border-[#172B32]/20",
//     link: "text-[#263F49]",
//     accent: "text-[#A44736]",
//     tag: "border-[#172B32]/25 text-[#263F49]",
//     number: "text-[#172B32]/10",
//     icon: FiLock,
//   },

//   style: {
//     panel: "bg-[#E8E1D8]",
//     word: "text-[#302820]",
//     muted: "text-[#62574C]",
//     rule: "border-[#302820]/20",
//     link: "text-[#514033]",
//     accent: "text-[#A44736]",
//     tag: "border-[#514033]/25 text-[#514033]",
//     number: "text-[#302820]/10",
//     icon: FiLayers,
//   },

//   automate: {
//     panel: "bg-[#E5DCD1]",
//     word: "text-[#292721]",
//     muted: "text-[#5B5146]",
//     rule: "border-[#292721]/20",
//     link: "text-[#42362C]",
//     accent: "text-[#A44736]",
//     tag: "border-[#42362C]/25 text-[#42362C]",
//     number: "text-[#292721]/10",
//     icon: FiZap,
//   },
// };

// const pillarImages = {
//   protect:
//     "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
//   secure:
//     "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1400&q=85",
//   style:
//     "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
//   automate:
//     "https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=1400&q=85",
// };

// export default function BrandPillars({
//   services = defaultServices,
// }) {
//   const serviceList = Array.isArray(services) ? services : [];

//   const section = useRef(null);
//   const track = useRef(null);
//   const bar = useRef(null);

//   const [horizontal, setHorizontal] = useState(false);

//   // Desktop horizontal scroll enhancement
//   useEffect(() => {
//     const mq = window.matchMedia(
//       "(min-width: 1024px) and (prefers-reduced-motion: no-preference)"
//     );

//     const apply = () => setHorizontal(mq.matches);

//     apply();
//     mq.addEventListener("change", apply);

//     return () => mq.removeEventListener("change", apply);
//   }, []);

//   // GSAP pinned horizontal scrolling
//   useEffect(() => {
//     if (!horizontal || !section.current || !track.current) return;

//     const ctx = gsap.context(() => {
//       const dist = () =>
//         Math.max(0, track.current.scrollWidth - window.innerWidth);

//       gsap.to(track.current, {
//         x: () => -dist(),
//         ease: "none",
//         scrollTrigger: {
//           trigger: section.current,
//           pin: true,
//           scrub: 0.6,
//           start: "top top",
//           end: () => "+=" + dist(),
//           invalidateOnRefresh: true,
//           onUpdate: (self) => {
//             if (bar.current) {
//               bar.current.style.transform = `scaleX(${self.progress})`;
//             }
//           },
//         },
//       });
//     }, section);

//     return () => ctx.revert();
//   }, [horizontal]);

//   return (
//     <section
//       ref={section}
//       aria-label="Protect, Secure, Style, Automate"
//       className={`relative ${
//         horizontal ? "h-screen overflow-hidden" : ""
//       }`}
//     >
//       <div
//         ref={track}
//         className={`flex ${
//           horizontal ? "h-full w-max flex-row" : "flex-col"
//         }`}
//       >
//         {pillars.map((p, index) => {
//           const t = themes[p.id] || themes.protect;

//           const included = (p.slugs || [])
//             .map((slug) =>
//               serviceList.find((s) => s.slug === slug)
//             )
//             .filter(Boolean);

//           return (
//             <article
//               key={p.id}
//               className={`
//                 relative flex flex-col justify-between
//                 overflow-hidden px-5 py-16 md:px-10
//                 ${t.panel}
//                 ${
//                   horizontal
//                     ? "h-full w-screen shrink-0 py-16 lg:py-20"
//                     : "min-h-[85svh] py-20"
//                 }
//               `}
//             >
//               {/* Top content */}
//               <div className="relative z-10 flex items-start justify-between gap-6">
//                 <p
//                   className={`max-w-sm text-base leading-relaxed md:text-lg ${t.muted}`}
//                 >
//                   {p.text}
//                 </p>

//                 <span className={`text-xs tracking-[0.2em] ${t.muted}`}>
//                   0{index + 1} / 04
//                 </span>
//               </div>

//               {/* Main content */}
//               <div className="relative z-10 mt-16 grid items-end gap-10 lg:mt-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
//                 {/* Heading and services */}
//                 <div className="relative z-10">
//                   <h2
//                     className={`
//                       font-display font-extrabold uppercase
//                       leading-[0.8] tracking-tighter
//                       text-[clamp(4rem,13vw,11rem)]
//                       ${t.word}
//                     `}
//                   >
//                     {p.name}
//                   </h2>

//                   <ul
//                     className={`
//                       mt-8 grid gap-x-8 gap-y-1
//                       border-t pt-6 sm:grid-cols-2
//                       lg:max-w-2xl
//                       ${t.rule}
//                     `}
//                   >
//                     {included.map((s) => (
//                       <li key={s.slug}>
//                         <Link
//                           href={`/services/${s.slug}`}
//                           className={`
//                             u-link inline-block py-1.5
//                             text-base font-semibold transition-opacity
//                             hover:opacity-60 md:text-lg
//                             ${t.link}
//                           `}
//                         >
//                           {s.title}
//                         </Link>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>

//                 {/* Pillar image */}
//                 <div className="relative h-[280px] w-full overflow-hidden sm:h-[360px] lg:h-[440px]">
//                   <div
//                     className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
//                     style={{
//                       backgroundImage: `url("${pillarImages[p.id]}")`,
//                     }}
//                     role="img"
//                     aria-label={`${p.name} property solutions`}
//                   />

//                   {/* Image overlay */}
//                   <div className="absolute inset-0 bg-black/10" />

//                   {/* Image number */}
//                   <span className="absolute bottom-5 right-5 text-sm tracking-widest text-white">
//                     PROPERTY TREAT / 0{index + 1}
//                   </span>
//                 </div>
//               </div>
//             </article>
//           );
//         })}
//       </div>

//       {/* Scroll progress indicator */}
//       {horizontal && (
//         <div
//           aria-hidden="true"
//           className="absolute inset-x-10 bottom-8 h-px bg-current opacity-20"
//         >
//           <div
//             ref={bar}
//             className="h-[3px] origin-left -translate-y-px bg-brand"
//             style={{ transform: "scaleX(0)" }}
//           />
//         </div>
//       )}
//     </section>
//   );
// }





// "use client";

// import { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import { gsap } from "../../lib/gsap";
// import { useSiteData } from "@/context/SiteDataContext";
// import { useMemo } from "react";
// import {
//   FiLayers,
//   FiLock,
//   FiShield,
//   FiZap,
// } from "react-icons/fi";

// const themes = {
//   protect: {
//     panel: "bg-[#EAE5DC]",
//     word: "text-[#172C2B]",
//     muted: "text-[#465650]",
//     rule: "border-[#172C2B]/20",
//     link: "text-[#263E38]",
//     accent: "text-[#A44736]",
//     tag: "border-[#263E38]/25 text-[#263E38]",
//     number: "text-[#172C2B]/10",
//     icon: FiShield,
//   },

//   secure: {
//     panel: "bg-[#DCE2DF]",
//     word: "text-[#172B32]",
//     muted: "text-[#46565B]",
//     rule: "border-[#172B32]/20",
//     link: "text-[#263F49]",
//     accent: "text-[#A44736]",
//     tag: "border-[#172B32]/25 text-[#263F49]",
//     number: "text-[#172B32]/10",
//     icon: FiLock,
//   },

//   style: {
//     panel: "bg-[#E8E1D8]",
//     word: "text-[#302820]",
//     muted: "text-[#62574C]",
//     rule: "border-[#302820]/20",
//     link: "text-[#514033]",
//     accent: "text-[#A44736]",
//     tag: "border-[#514033]/25 text-[#514033]",
//     number: "text-[#302820]/10",
//     icon: FiLayers,
//   },

//   automate: {
//     panel: "bg-[#E5DCD1]",
//     word: "text-[#292721]",
//     muted: "text-[#5B5146]",
//     rule: "border-[#292721]/20",
//     link: "text-[#42362C]",
//     accent: "text-[#A44736]",
//     tag: "border-[#42362C]/25 text-[#42362C]",
//     number: "text-[#292721]/10",
//     icon: FiZap,
//   },
// };

// export default function BrandPillars({ settings = {} }) {
//   const section = useRef(null);
//   const track = useRef(null);
//   const bar = useRef(null);

//   const [horizontal, setHorizontal] = useState(false);
//   const [activeSlides, setActiveSlides] = useState({});

//   const {
//     pillars,
//     pillarsLoading,
//     pillarsError,
//   } = useSiteData();

// const pillarList = useMemo(
//   () => (Array.isArray(pillars) ? pillars : []),
//   [pillars]
// );

//   // Automatic image slideshow
//   useEffect(() => {
//     if (!pillarList.length) return;

//     const interval = setInterval(() => {
//       setActiveSlides((previous) => {
//         const next = { ...previous };

//         pillarList.forEach((pillar) => {
//           const images = Array.isArray(pillar.images)
//             ? pillar.images
//             : [];

//           if (images.length > 1) {
//             next[pillar.id] =
//               ((previous[pillar.id] || 0) + 1) % images.length;
//           }
//         });

//         return next;
//       });
//     }, 1800);

//     return () => clearInterval(interval);
//   }, [pillarList]);

//   // Desktop horizontal scroll enhancement
//   useEffect(() => {
//     const mq = window.matchMedia(
//       "(min-width: 1024px) and (prefers-reduced-motion: no-preference)"
//     );

//     const apply = () => setHorizontal(mq.matches);

//     apply();
//     mq.addEventListener("change", apply);

//     return () => mq.removeEventListener("change", apply);
//   }, []);

//   // GSAP pinned horizontal scrolling
//   useEffect(() => {
//     if (
//       !horizontal ||
//       !pillarList.length ||
//       !section.current ||
//       !track.current
//     ) {
//       return;
//     }

//     const ctx = gsap.context(() => {
//       const dist = () =>
//         Math.max(
//           0,
//           track.current.scrollWidth - window.innerWidth
//         );

//       gsap.to(track.current, {
//         x: () => -dist(),
//         ease: "none",
//         scrollTrigger: {
//           trigger: section.current,
//           pin: true,
//           scrub: 0.6,
//           start: "top top",
//           end: () => "+=" + dist(),
//           invalidateOnRefresh: true,

//           onUpdate: (self) => {
//             if (bar.current) {
//               bar.current.style.transform =
//                 `scaleX(${self.progress})`;
//             }
//           },
//         },
//       });
//     }, section);

//     return () => ctx.revert();
//   }, [horizontal, pillarList.length]);

//   if (pillarsLoading) {
//     return (
//       <section className="flex min-h-[50vh] items-center justify-center">
//         <p className="text-sm text-[#77716C]">
//           Loading property solutions...
//         </p>
//       </section>
//     );
//   }

//   if (pillarsError) {
//     return (
//       <section className="flex min-h-[30vh] items-center justify-center">
//         <p className="text-sm text-[#77716C]">
//           Unable to load property solutions.
//         </p>
//       </section>
//     );
//   }

//   if (!pillarList.length) {
//     return null;
//   }

//   return (
//     <section
//       ref={section}
//       aria-label="Protect, Secure, Style, Automate"
//       className={`relative ${
//         horizontal ? "h-screen overflow-hidden" : ""
//       }`}
//     >
//       <div
//         ref={track}
//         className={`flex ${
//           horizontal
//             ? "h-full w-max flex-row"
//             : "flex-col"
//         }`}
//       >


        
//         {pillarList.map((p, index) => {
//           const t = themes[p.id] || themes.protect;

//           const included = Array.isArray(p.services)
//             ? p.services.filter(
//                 (service) =>
//                   service &&
//                   typeof service === "object" &&
//                   service.enabled !== false
//               )
//             : [];

//           const images = Array.isArray(p.images)
//             ? p.images.filter(Boolean)
//             : [];

//           const activeIndex =
//             images.length > 0
//               ? (activeSlides[p.id] || 0) % images.length
//               : 0;

//           const currentImage = images[activeIndex];

//           return (
//             <article
//               key={p._id || p.id}
//               className={`
//                 relative flex flex-col justify-between
//                 overflow-hidden px-5 py-16 md:px-10
//                 ${t.panel}
//                 ${
//                   horizontal
//                     ? "h-full w-screen shrink-0 py-16 lg:py-20"
//                     : "min-h-[85svh] py-20"
//                 }
//               `}
//             >
//               {/* Top content */}
//               <div className="relative z-10 flex items-start justify-between gap-6">
//                 <p
//                   className={`max-w-sm text-base leading-relaxed md:text-lg ${t.muted}`}
//                 >
//                   {p.text}
//                 </p>

//                 <span className={`text-xs tracking-[0.2em] ${t.muted}`}>
//                   {String(index + 1).padStart(2, "0")} /{" "}
//                   {String(pillarList.length).padStart(2, "0")}
//                 </span>
//               </div>

//               {/* Main content */}
//               <div className="relative z-10 mt-16 grid items-end gap-10 lg:mt-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
//                 {/* Heading and services */}
//                 <div className="relative z-10">
//                   <h2
//                     className={`
//                       font-display font-extrabold uppercase
//                       leading-[0.8] tracking-tighter
//                       text-[clamp(4rem,13vw,11rem)]
//                       ${t.word}
//                     `}
//                   >
//                     {p.name}
//                   </h2>

//                   <ul
//                     className={`
//                       mt-8 grid gap-x-8 gap-y-1
//                       border-t pt-6 sm:grid-cols-2
//                       lg:max-w-2xl
//                       ${t.rule}
//                     `}
//                   >
//                     {included.map((service) => (
//                       <li key={service._id || service.slug}>
//                         <Link
//                           href={`/services/${service.slug}`}
//                           className={`
//                             u-link inline-block py-1.5
//                             text-base font-semibold transition-opacity
//                             hover:opacity-60 md:text-lg
//                             ${t.link}
//                           `}
//                         >
//                           {service.title}
//                         </Link>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>

//                 {/* Slideshow image */}
//                 <div className="relative h-[380px] w-full overflow-hidden bg-[#D5D0C8] sm:h-[480px] lg:h-[min(68vh,620px)]">
//                   {currentImage && (
//                     <img
//                       key={`${p.id}-${currentImage}`}
//                       src={currentImage}
//                       alt={`${p.name} property solutions`}
//                       loading="eager"
//                       className="pillar-slide absolute inset-0 h-full w-full object-cover"
//                     />
//                   )}

//                   <div className="absolute inset-0 bg-black/10" />

//                   <span className="absolute bottom-5 right-5 text-sm tracking-widest text-white">
//                     PROPERTY TREAT /{" "}
//                     {String(index + 1).padStart(2, "0")}
//                   </span>

//                   {images.length > 1 && (
//                     <span className="absolute bottom-5 left-5 text-sm tracking-widest text-white">
//                       {String(activeIndex + 1).padStart(2, "0")} /{" "}
//                       {String(images.length).padStart(2, "0")}
//                     </span>
//                   )}
//                 </div>
//               </div>
//             </article>
//           );
//         })}
//       </div>

//       {/* Scroll progress */}
//       {horizontal && (
//         <div
//           aria-hidden="true"
//           className="absolute inset-x-10 bottom-8 h-px bg-current opacity-20"
//         >
//           <div
//             ref={bar}
//             className="h-[3px] origin-left -translate-y-px bg-brand"
//             style={{ transform: "scaleX(0)" }}
//           />
//         </div>
//       )}

//       {/* Slideshow transition */}
//       <style jsx>{`
//         .pillar-slide {
//           animation: pillarFade 1.1s ease both;
//         }

//         @keyframes pillarFade {
//           from {
//             opacity: 0;
//             transform: scale(1.035);
//           }
//           to {
//             opacity: 1;
//             transform: scale(1);
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .pillar-slide {
//             animation: none;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }
