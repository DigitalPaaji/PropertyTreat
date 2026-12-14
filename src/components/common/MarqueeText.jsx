"use client";
import { Fragment } from "react";

const VARIANTS = {
  light: "bg-paper text-brand",
  red: "bg-brand text-white",
  dark: "bg-ink text-white",
  plain: "bg-transparent text-brand",
};

/**
 * Seamless marquee. Two identical groups sit in one track; the track moves -50%
 * so the loop never visibly resets. Pure CSS, compositor-only transform.
 * speed = seconds per loop (higher = slower). direction: "left" | "right".
 */
export default function MarqueeText({
  text, speed = 30, direction = "left", variant = "light",
  outlined = false, separator = "✳", pauseOnHover = true, className = "",
}) {
  const group = () => (
    <div className="flex shrink-0 items-center" aria-hidden="true">
      {Array.from({ length: 4 }).map((_, i) => (
        <Fragment key={i}>
          <span className={`px-6 text-[clamp(3rem,11vw,10rem)] font-extrabold leading-none tracking-tight ${outlined ? "text-outline" : ""}`}>{text}</span>
          <span className="px-2 text-[clamp(2rem,6vw,5rem)] leading-none">{separator}</span>
        </Fragment>
      ))}
    </div>
  );
  return (
    <div className={`overflow-hidden py-6 ${VARIANTS[variant]} ${pauseOnHover ? "marquee-pause" : ""} ${className}`}>
      <span className="sr-only">{text}</span>
      <div className="marquee-track" style={{ "--marquee-speed": `${speed}s`, "--marquee-dir": direction === "right" ? "reverse" : "normal" }}>
        {group()}{group()}
      </div>
    </div>
  );
}
