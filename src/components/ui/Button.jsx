"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

const MotionLink = motion.create(Link);

const styles = {
  primary: "bg-brand text-white hover:bg-brand-deep",
  dark: "bg-navy text-white hover:bg-brand",
  light: "bg-white text-navy hover:bg-navy hover:text-white",
  outlineLight: "border border-white/60 text-white hover:bg-white hover:text-navy",
  outlineDark: "border border-navy/30 text-navy hover:bg-navy hover:text-white",
};

export default function Button({ href, children, variant = "primary", icon = true, className = "", ...props }) {
  return (
    <MotionLink
      href={href}
      whileTap={{ scale: 0.97 }}
      className={`group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-6 py-3 text-[15px] font-semibold transition-colors duration-300 ${styles[variant]} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {icon && (
        <FiArrowUpRight
          aria-hidden="true"
          className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </MotionLink>
  );
}
