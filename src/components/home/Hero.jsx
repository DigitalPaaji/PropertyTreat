
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

const API_ORIGIN = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"
).replace(/\/api\/?$/, "");

function getImageUrl(src) {
  if (!src) return "";
  if (/^(https?:|data:|blob:)/i.test(src)) return src;

  if (src.startsWith("/uploads/") || src.startsWith("uploads/")) {
    return `${API_ORIGIN}/${src.replace(/^\/+/, "")}`;
  }

  return src;
}

const FALLBACK_SLIDES = [
  {
    headingLines: ["Smart Spaces.", "Thoughtfully", "Transformed."],
    description:
      "Protect, secure, style and automate your property with solutions designed around the way you live and work.",
    backgroundImage:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90",
    stats: [
      { value: "01", label: "Smart property solutions" },
      { value: "04", label: "Core solution pillars" },
    ],
    buttonText: "Explore Services",
    buttonLink: "/services",
  },
];

export default function Hero({ settings }) {
  const root = useRef(null);
  const previous = useRef(0);
  const [index, setIndex] = useState(0);

  const slides = (
    Array.isArray(settings?.slides) && settings.slides.length
      ? settings.slides
      : FALLBACK_SLIDES
  )
    .filter((slide) => slide.enabled !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const autoplayMs = Math.max(
    1000,
    Number(settings?.autoplayMs) || 7000
  );

  const exploreText = settings?.exploreText || "Explore Services";

  const go = useCallback(
    (next) => {
      setIndex((current) => {
        const count = slides.length;
        if (!count) return 0;
        return (next + count) % count;
      });
    },
    [slides.length]
  );

  useEffect(() => {
    if (index >= slides.length) setIndex(0);
  }, [index, slides.length]);

  useEffect(() => {
    if (!slides.length || !root.current) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const element = root.current;
    const first = previous.current === index && !element.dataset.ready;
    const duration = reducedMotion ? 0 : 1;

    const ctx = gsap.context(() => {
      const outgoing = previous.current;

      if (outgoing !== index) {
        gsap.to(`[data-bg="${outgoing}"]`, {
          opacity: 0,
          duration: 1.2 * duration,
        });

        gsap.to(`[data-txt="${outgoing}"]`, {
          opacity: 0,
          duration: 0.35 * duration,
          onComplete() {
            gsap.set(`[data-txt="${outgoing}"]`, {
              visibility: "hidden",
            });
          },
        });

        gsap.fromTo(
          `[data-bg="${index}"]`,
          { opacity: 0 },
          { opacity: 1, duration: 1.2 * duration }
        );
      }

      gsap.set(`[data-txt="${index}"]`, {
        visibility: "visible",
        opacity: 1,
      });

      if (!reducedMotion) {
        gsap.fromTo(
          `[data-bg="${index}"] .bg-img`,
          { scale: first ? 1.2 : 1.12 },
          {
            scale: 1,
            duration: 2.4,
            ease: "power2.out",
          }
        );

        gsap.from(`[data-txt="${index}"] .ln`, {
          yPercent: 110,
          duration: 1,
          stagger: 0.12,
          ease: "power4.out",
          delay: first ? 0.2 : 0.45,
        });

        gsap.from(`[data-txt="${index}"] .fd`, {
          y: 22,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          delay: first ? 0.7 : 0.8,
        });
      }
    }, element);

    element.dataset.ready = "1";
    previous.current = index;

    return () => ctx.revert();
  }, [index, slides.length]);

  useEffect(() => {
    if (
      slides.length <= 1 ||
      settings?.autoplay === false ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const timer = setTimeout(() => go(index + 1), autoplayMs);
    return () => clearTimeout(timer);
  }, [index, go, autoplayMs, slides.length, settings?.autoplay]);

  if (!slides.length) return null;

  const activeSlide = slides[index] || slides[0];

  return (
    <section
      ref={root}
      className="bg-white p-3 md:p-5"
      aria-roledescription="carousel"
      aria-label="Featured"
    >
      <div className="relative h-[calc(100svh-1.5rem)] min-h-[580px] overflow-hidden rounded-[22px] bg-ink text-white md:h-[calc(100svh-2.5rem)] md:min-h-[620px] md:rounded-[30px]">
        {/* Background slides */}
        {slides.map((slide, n) => (
          <div
            key={slide._id || n}
            data-bg={n}
            className="absolute inset-0"
            style={{ opacity: n === index ? 1 : 0 }}
            aria-hidden="true"
          >
            <div
              className="bg-img absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: slide.backgroundImage
                  ? `url("${getImageUrl(slide.backgroundImage)}")`
                  : "none",
              }}
            />
          </div>
        ))}

        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20" />

        {/* Slide content */}
        <div className="absolute inset-0 flex items-center px-6 pb-10 pt-16 md:px-20 md:pb-0 md:pt-0">
          <div className="relative w-full max-w-2xl">
            {slides.map((slide, n) => (
              <div
                key={slide._id || n}
                data-txt={n}
                className={
                  n === index
                    ? ""
                    : "invisible absolute left-0 top-0 w-full"
                }
                style={n === index ? undefined : { opacity: 0 }}
                aria-live={n === index ? "polite" : "off"}
              >
                <h1 className="text-[clamp(2.4rem,6.2vw,5.4rem)] font-semibold leading-[1.02] tracking-tight">
                  {(slide.headingLines || []).map((line, lineIndex) => (
                    <span
                      key={`${line}-${lineIndex}`}
                      className="block overflow-hidden pb-[0.1em]"
                    >
                      <span className="ln block">{line}</span>
                    </span>
                  ))}
                </h1>

                {slide.description && (
                  <p className="fd mt-5 max-w-md text-sm leading-relaxed text-white/85 md:text-[15px]">
                    {slide.description}
                  </p>
                )}

                {slide.stats?.length > 0 && (
                  <div className="fd mt-6 grid max-w-md grid-cols-2 gap-6 border-t border-white/40 pt-4">
                    {slide.stats.map((stat, statIndex) => (
                      <div key={`${stat.value}-${statIndex}`}>
                        <p className="text-xl font-semibold md:text-2xl">
                          {stat.value}
                        </p>
                        <p className="mt-1 text-[11px] leading-snug text-white/75 md:text-xs">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <Link
                  href={slide.buttonLink || "/services"}
                  className="fd group mt-7 inline-flex items-center gap-4 rounded-full bg-brand-deep py-1.5 pl-6 pr-1.5 text-sm font-semibold transition-colors hover:bg-brand"
                >
                  {slide.buttonText || exploreText}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:translate-x-1">
                    <FiArrowRight />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation arrows */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 backdrop-blur transition hover:bg-brand md:flex"
            >
              <FiChevronLeft />
            </button>

            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 backdrop-blur transition hover:bg-brand md:flex"
            >
              <FiChevronRight />
            </button>
          </>
        )}

        {/* Slide dots */}
        {slides.length > 1 && (
          <div
            className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2"
            role="tablist"
            aria-label="Slides"
          >
            {slides.map((slide, n) => (
              <button
                key={slide._id || n}
                type="button"
                role="tab"
                aria-selected={n === index}
                aria-label={`Slide ${n + 1}`}
                onClick={() => setIndex(n)}
                className={`h-2 rounded-full transition-all duration-500 ${
                  n === index
                    ? "w-6 bg-white"
                    : "w-2 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        )}

        {/* Bottom-right notch */}
        <Link
          href={activeSlide.buttonLink || "/services"}
          className="notch notch-br absolute bottom-0 right-0 flex items-center gap-1.5 rounded-tl-[22px] px-5 py-3.5 text-xs font-semibold text-ink transition-colors hover:text-brand md:px-6 md:text-[13px]"
        >
          {exploreText}
          <FiArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
