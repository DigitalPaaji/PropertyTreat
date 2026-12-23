"use client";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { IMAGES } from "@/lib/constants";
import Photo from "@/components/common/Photo";

gsap.registerPlugin(ScrollTrigger);

/**
 * Pinned, scrubbed circle -> full-bleed landscape.
 * The frame is always 100vw x 100vh; a clip-path inset (with matching radius) is
 * interpolated from a centred circle to the full viewport, so there is no layout
 * change, no overflow and no layout jump. Start values are recomputed on refresh.
 */
export default function CircularImageReveal({ settings = {} }) {
  const root = useRef(null);


const DEFAULT_REVEAL = {
  image: "/images/hero-1.jpg",
  headingLines: [
    "Every Detail.",
    "Every Space.",
    "Every Possibility.",
  ],
  description:
    "From intelligent security to refined interiors and customized property solutions, we help make every space more functional, protected and visually appealing.",
};

const data = {
  ...DEFAULT_REVEAL,
  ...settings,
};

const imageUrl = data.image || DEFAULT_REVEAL.image;

  // Layout effect: cleanup must unpin BEFORE React removes the DOM
  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduce) {
        gsap.set(".cr-frame", { clipPath: "inset(0px round 0px)" });
        gsap.set(".cr-copy", { opacity: 1 });
        return;
      }
      const d = () => Math.min(window.innerWidth * 0.78, window.innerHeight * 0.62, 620);
      const startClip = () => {
        const dia = d();
        const iy = (window.innerHeight - dia) / 2, ix = (window.innerWidth - dia) / 2;
        return `inset(${iy}px ${ix}px ${iy}px ${ix}px round ${dia / 2}px)`;
      };
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "+=180%", pin: true, scrub: 0.8,
          anticipatePin: 1, invalidateOnRefresh: true },
        defaults: { ease: "none" },
      });
      tl.fromTo(".cr-frame", { clipPath: startClip }, { clipPath: "inset(0px 0px 0px 0px round 0px)", duration: 1, ease: "power2.inOut" }, 0)
        .fromTo(".cr-img", { scale: 1.35 }, { scale: 1, duration: 1 }, 0)
        .fromTo(".cr-shade", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.55)
        .fromTo(".cr-line", { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.12, duration: 0.4, ease: "power3.out" }, 0.65)
        .fromTo(".cr-copy", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, 0.9);
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div>
      <section ref={root} className="relative h-screen overflow-hidden bg-paper" aria-label="Spaces that work smarter">
        <div className="cr-frame absolute inset-0 overflow-hidden" style={{ clipPath: "inset(0px round 0px)" }}>
          <Photo src={imageUrl} className="cr-img absolute inset-0" aria-hidden="true" />
          <div className="cr-shade absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-end p-6 text-white md:p-16">
            <h2 className="max-w-4xl text-[clamp(2.2rem,6vw,5.5rem)] font-extrabold leading-[1] tracking-tight">
              {data.headingLines.map((line, index) => (
    <span key={`${line}-${index}`} className="block overflow-hidden pb-[0.08em]">
      <span className="cr-line block">{line}</span>
    </span>
  ))}
            </h2>
            <p className="cr-copy mt-6 max-w-md text-sm leading-relaxed text-white/85 md:text-base">
            {data.description}
              {/* From intelligent security to refined interiors and customized property solutions, we help make every space more functional, protected and visually appealing. */}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}




// "use client";
// import { useEffect, useRef } from "react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// // import { IMAGES } from "@/lib/constants";
// import Photo from "@/components/common/Photo";

// gsap.registerPlugin(ScrollTrigger);

// /**
//  * Pinned, scrubbed circle -> full-bleed landscape.
//  * The frame is always 100vw x 100vh; a clip-path inset (with matching radius) is
//  * interpolated from a centred circle to the full viewport, so there is no layout
//  * change, no overflow and no layout jump. Start values are recomputed on refresh.
//  */
// export default function CircularImageReveal({ settings = {} }) {
//   const root = useRef(null);


// const DEFAULT_REVEAL = {
//   image: "/images/hero-1.jpg",
//   headingLines: [
//     "Every Detail.",
//     "Every Space.",
//     "Every Possibility.",
//   ],
//   description:
//     "From intelligent security to refined interiors and customized property solutions, we help make every space more functional, protected and visually appealing.",
// };

// const data = {
//   ...DEFAULT_REVEAL,
//   ...settings,
// };

// const imageUrl = data.image || DEFAULT_REVEAL.image;

//   useEffect(() => {
//     const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
//     const ctx = gsap.context(() => {
//       if (reduce) {
//         gsap.set(".cr-frame", { clipPath: "inset(0px round 0px)" });
//         gsap.set(".cr-copy", { opacity: 1 });
//         return;
//       }
//       const d = () => Math.min(window.innerWidth * 0.78, window.innerHeight * 0.62, 620);
//       const startClip = () => {
//         const dia = d();
//         const iy = (window.innerHeight - dia) / 2, ix = (window.innerWidth - dia) / 2;
//         return `inset(${iy}px ${ix}px ${iy}px ${ix}px round ${dia / 2}px)`;
//       };
//       const tl = gsap.timeline({
//         scrollTrigger: { trigger: root.current, start: "top top", end: "+=180%", pin: true, scrub: 0.8,
//           anticipatePin: 1, invalidateOnRefresh: true },
//         defaults: { ease: "none" },
//       });
//       tl.fromTo(".cr-frame", { clipPath: startClip }, { clipPath: "inset(0px 0px 0px 0px round 0px)", duration: 1, ease: "power2.inOut" }, 0)
//         .fromTo(".cr-img", { scale: 1.35 }, { scale: 1, duration: 1 }, 0)
//         .fromTo(".cr-shade", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.55)
//         .fromTo(".cr-line", { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, stagger: 0.12, duration: 0.4, ease: "power3.out" }, 0.65)
//         .fromTo(".cr-copy", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3 }, 0.9);
//     }, root);
//     return () => ctx.revert();
//   }, []);

//   return (
//     <section ref={root} className="relative h-screen overflow-hidden bg-paper" aria-label="Spaces that work smarter">
//       <div className="cr-frame absolute inset-0 overflow-hidden" style={{ clipPath: "inset(0px round 0px)" }}>
//         <Photo src={imageUrl} className="cr-img absolute inset-0" aria-hidden="true" />
//         <div className="cr-shade absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
//         <div className="absolute inset-0 flex flex-col justify-end p-6 text-white md:p-16">
//           <h2 className="max-w-4xl text-[clamp(2.2rem,6vw,5.5rem)] font-extrabold leading-[1] tracking-tight">
//             {data.headingLines.map((line, index) => (
//   <span key={`${line}-${index}`} className="block overflow-hidden pb-[0.08em]">
//     <span className="cr-line block">{line}</span>
//   </span>
// ))}
//           </h2>
//           <p className="cr-copy mt-6 max-w-md text-sm leading-relaxed text-white/85 md:text-base">
//           {data.description}
//             {/* From intelligent security to refined interiors and customized property solutions, we help make every space more functional, protected and visually appealing. */}
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }
