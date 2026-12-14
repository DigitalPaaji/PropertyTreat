"use client";
import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

export default function MagneticButton({ href = "#", children, variant = "red", className = "" }) {
  const ref = useRef(null);
  const fine = () => window.matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches;
  const move = (e) => {
    if (!fine() || !ref.current) return;
    const b = ref.current.getBoundingClientRect();
    gsap.to(ref.current, { x: (e.clientX - b.left - b.width / 2) * 0.25, y: (e.clientY - b.top - b.height / 2) * 0.35, duration: 0.3 });
  };
  const leave = () => ref.current && gsap.to(ref.current, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.5)" });
  const styles = {
    red: "bg-brand text-white hover:bg-brand-deep",
    white: "bg-white text-ink hover:bg-paper",
    ghost: "border border-white/60 text-white hover:bg-white hover:text-ink",
  };
  return (
    <Link ref={ref} href={href} onMouseMove={move} onMouseLeave={leave}
      className={`inline-block rounded-full px-7 py-4 text-xs font-extrabold tracking-[0.18em] transition-colors ${styles[variant]} ${className}`}>
      {children}
    </Link>
  );
}
