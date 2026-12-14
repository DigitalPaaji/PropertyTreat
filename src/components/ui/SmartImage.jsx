"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * next/image wrapper for `fill` images. If the file is missing (photo not yet
 * added to /public/images) it falls back to a branded navy/red panel so the
 * layout never breaks. The parent must be `relative`.
 */
export default function SmartImage({ src, alt, sizes = "100vw", priority = false, className = "", ...rest }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 bg-navy"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(198,56,43,.5), rgba(16,28,43,0) 62%), repeating-linear-gradient(45deg, rgba(255,255,255,.045) 0 1px, transparent 1px 14px)",
        }}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
      {...rest}
    />
  );
}
