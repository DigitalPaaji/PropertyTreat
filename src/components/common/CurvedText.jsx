"use client";
import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Text on a circular SVG path; rotates subtly with scroll (scrub). */
export default function CurvedText({ text, size = 360, rotate = 120, className = "", fontSize = 20 }) {
  const id = "ct" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const ref = useRef(null);
  const r = 160;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        rotation: rotate, ease: "none", transformOrigin: "50% 50%",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0.6 },
      });
    });
    return () => ctx.revert();
  }, [rotate]);

  return (
    <svg ref={ref} viewBox="0 0 400 400" width={size} height={size} className={`max-w-full ${className}`} role="img" aria-label={text}>
      <defs><path id={id} d={`M200,200 m-${r},0 a${r},${r} 0 1,1 ${r * 2},0 a${r},${r} 0 1,1 -${r * 2},0`} /></defs>
      <text fill="currentColor" fontSize={fontSize} fontWeight="800" letterSpacing="4">
        <textPath href={`#${id}`} textLength={2 * Math.PI * r - 6} lengthAdjust="spacing">{text}</textPath>
      </text>
    </svg>
  );
}
