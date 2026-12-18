
"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { FiArrowUpRight, FiGrid } from "react-icons/fi";

export default function ServiceIntro({ otherServices = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef([]);

  const services = Array.isArray(otherServices)
    ? otherServices.filter((item) => item.enabled !== false)
    : [];

  useEffect(() => {
    itemRefs.current = itemRefs.current.slice(0, services.length);

    if (!services.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveIndex(
              Number(entry.target.getAttribute("data-index"))
            );
          }
        });
      },
      {
        root: null,
        rootMargin: "-25% 0px -45% 0px",
        threshold: 0.1,
      }
    );

    itemRefs.current.forEach((element) => {
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [services.length]);

  if (!services.length) return null;

  return (
    <section className="relative isolate bg-[#151515] py-24 text-white md:py-32">
      {/* Background lighting */}
      <div className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-[#E76425]/[0.07] blur-[130px]" />

      <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#E76425]/[0.04] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 md:px-12 lg:px-20 xl:px-28">

        {/* SIDEBAR + SERVICES */}
     <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">

          {/* LEFT: STICKY SIDEBAR */}
<div className="relative z-20 h-fit min-w-0 self-start lg:sticky lg:top-28 lg:self-start">
            <div className="space-y-7">

              <span className="inline-flex items-center gap-2 rounded-full border border-[#E76425]/30 bg-[#E76425]/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E4776D]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E76425]" />
                Explore Our Services
              </span>

              <h2 className="text-4xl font-medium leading-[1.1] tracking-[-0.045em] text-white sm:text-5xl lg:text-[54px]">
                More ways to
                <br />
                <span className="font-semibold text-[#E76425]">
                  transform.
                </span>
              </h2>

              <p className="max-w-sm text-sm font-light leading-8 text-white/55 sm:text-base">
                From protection and security to automation and design,
                discover the complete range of solutions that make your
                property more comfortable, secure and functional.
              </p>

              {/* Service Count */}
              <div className="flex items-center gap-4 pt-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E76425]/35 bg-[#E76425]/10 text-sm font-medium text-[#E4776D]">
                  {String(services.length).padStart(2, "0")}
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white">
                    Other Services
                  </p>

                  <p className="mt-1 text-[11px] text-white/40">
                    Complete property solutions
                  </p>
                </div>
              </div>

              <p className="pt-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white/30">
                Protect <span className="px-1.5 text-[#E76425]">·</span>
                Secure <span className="px-1.5 text-[#E76425]">·</span>
                Style <span className="px-1.5 text-[#E76425]">·</span>
                Automate
              </p>

              {/* Active service indicator */}
              <div className="border-t border-white/10 pt-5">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">
                  Currently Exploring
                </p>

                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-[#E4776D]">
                    {String(activeIndex + 1).padStart(2, "0")}
                  </span>

                  <p className="text-sm font-medium text-white">
                    {services[activeIndex]?.title}
                  </p>
                </div>

                <div className="mt-4 h-[2px] w-full overflow-hidden bg-white/10">
                  <div
                    className="h-full bg-[#E76425] transition-all duration-500"
                    style={{
                      width: `${
                        ((activeIndex + 1) / services.length) * 100
                      }%`,
                    }}
                  />
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT: SCROLLING SERVICES */}
          <div className="flex min-w-0 flex-col">

            {services.map((item, idx) => {
              const isActive = activeIndex === idx;

              return (
                <article
                  key={item._id || item.slug}
                  ref={(element) => {
                    itemRefs.current[idx] = element;
                  }}
                  data-index={idx}
                  className={`group relative border-b border-white/10 py-9 first:pt-0 last:pb-0 transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-55"
                  } hover:opacity-100`}
                >
                  {/* Index and Category */}
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E76425]">
                      {item.number || String(idx + 1).padStart(2, "0")}

                      <span className="px-2 text-white/25">/</span>

                      {item.category || "PROPERTY SOLUTIONS"}
                    </span>

                    <span
                      className={`h-px max-w-12 flex-1 transition-colors duration-500 ${
                        isActive ? "bg-[#E76425]" : "bg-white/15"
                      }`}
                    />
                  </div>

                  {/* Service Title */}
                  <Link
                    href={`/services/${item.slug}`}
                    className="flex items-center gap-4"
                  >
                    <div
                      className={`transition-colors duration-500 ${
                        isActive ? "text-[#E4776D]" : "text-white/45"
                      }`}
                    >
                      <FiGrid size={25} strokeWidth={1.5} />
                    </div>

                    <h3
                      className={`flex-1 text-xl font-medium tracking-[-0.025em] transition-colors duration-500 sm:text-2xl lg:text-[28px] ${
                        isActive ? "text-white" : "text-white/75"
                      }`}
                    >
                      {item.title}
                    </h3>

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/45 transition-colors duration-300 group-hover:border-[#E76425]/60 group-hover:text-[#E4776D]">
                      <FiArrowUpRight size={18} />
                    </div>
                  </Link>

                  {/* Short Description */}
                  {(item.shortDescription || item.description) && (
                    <p
                      className={`mt-4 max-w-xl pl-10 text-sm font-light leading-7 transition-colors duration-500 ${
                        isActive ? "text-white/65" : "text-white/35"
                      }`}
                    >
                      {item.shortDescription || item.description}
                    </p>
                  )}

                  {/* Explore Link */}
                  <div className="mt-5 pl-10">
                    <Link
                      href={`/services/${item.slug}`}
                      className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#E4776D] transition-all hover:gap-4"
                    >
                      Explore Service
                      <FiArrowUpRight size={14} />
                    </Link>
                  </div>
                </article>
              );
            })}

          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
