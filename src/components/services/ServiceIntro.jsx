"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

import { serviceDetails } from "@/data/serviceDetails";

const serviceImages = {
  "smart-security-access":
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",

  "window-films-glass-protection":
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",

  "surface-protection-ppf":
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",

  "wraps-surface-customization":
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",

  "signs-stickers-decals":
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",

  "blinds-window-coverings":
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",

  "smart-lighting":
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",

  "audio-entertainment":
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",

  "smart-home-connectivity":
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",

  "property-care":
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",

  "commercial-property-solutions":
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85",
};

export default function ServiceIntro({ service }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef([]);

  const otherServices = serviceDetails.filter(
    (item) => item.slug !== service.slug,
  );

  // Detect active service during normal page scrolling
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveIndex(Number(entry.target.getAttribute("data-index")));
          }
        });
      },
      {
        root: null,
        rootMargin: "-25% 0px -45% 0px",
        threshold: 0.1,
      },
    );

    itemRefs.current.forEach((element) => {
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [otherServices.length]);

  return (
    <section className="relative isolate bg-[#151515] py-24 text-white md:py-32">
      {/* Background lighting */}
      <div className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-[#C6382B]/[0.07] blur-[130px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#C6382B]/[0.04] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-5 md:px-12 lg:px-20 xl:px-28">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: STICKY ONLY WITHIN THIS SECTION */}
          <div className="relative h-fit space-y-7 lg:sticky lg:top-28 lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C6382B]/30 bg-[#C6382B]/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E4776D]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C6382B]" />
              Explore Our Services
            </span>

            <h2 className="text-4xl font-medium leading-[1.1] tracking-[-0.045em] text-white sm:text-5xl lg:text-[54px]">
              More ways to
              <br />
              <span className="font-semibold text-[#D95649]">transform.</span>
            </h2>

            <p className="max-w-sm text-sm font-light leading-8 text-white/55 sm:text-base">
              From protection and security to automation and design, discover
              the complete range of solutions that make your property more
              comfortable, secure and functional.
            </p>

            <div className="flex items-center gap-4 pt-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C6382B]/35 bg-[#C6382B]/10 text-sm font-medium text-[#E4776D]">
                {String(otherServices.length).padStart(2, "0")}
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
              Protect <span className="px-1.5 text-[#C6382B]">·</span>
              Secure <span className="px-1.5 text-[#C6382B]">·</span>
              Style <span className="px-1.5 text-[#C6382B]">·</span>
              Automate
            </p>
          </div>

          {/* RIGHT: SERVICES ON RIGHT SIDE */}
          <div className="flex min-w-0 flex-col space-y-12 lg:col-span-7">
            {otherServices.map((item, idx) => {
              const Icon = item.icon;
              const isActive = activeIndex === idx;
              const image = serviceImages[item.slug];
          console.table(
  otherServices.map((item) => ({
    title: item.title,
    slug: item.slug,
    imageFound: Boolean(serviceImages[item.slug]),
  }))
);
              return (
  <div
    key={item.slug}
    ref={(element) => {
      itemRefs.current[idx] = element;
    }}
    data-index={idx}
    className={`group relative isolate border-b border-white/10 pb-9 transition-opacity duration-500 ${
      isActive ? "opacity-100" : "opacity-60"
    } hover:opacity-100`}
  >
                  {/* Active service image */}
                  {/* Hover background image */}
             {image && (
      <div
        className="pointer-events-none absolute inset-0 z-0 rounded-sm bg-cover bg-center opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          backgroundImage: `linear-gradient(
            90deg,
            rgba(21,21,21,0.65),
            rgba(21,21,21,0.45),
            rgba(21,21,21,0.65)
          ), url("${image}")`,
        }}
      />
    )}
                  <div className="relative z-10">
                    {/* Index and category */}
                    <div className="mb-4 flex items-center justify-between gap-4">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D95649]">
                        {item.number || String(idx + 1).padStart(2, "0")}
                        <span className="px-2 text-white/25">/</span>
                        {item.category}
                      </span>

                      <span
                        className={`h-px flex-1 max-w-12 transition-colors duration-500 ${
                          isActive ? "bg-[#C6382B]" : "bg-white/15"
                        }`}
                      />
                    </div>

                    {/* Service title */}
                    <Link
                      href={`/services/${item.slug}`}
                      className="flex items-center gap-4"
                    >
                      <div
                        className={`transition-colors duration-500 ${
                          isActive ? "text-[#E4776D]" : "text-white/45"
                        }`}
                      >
                        {Icon && <Icon size={25} strokeWidth={1.5} />}
                      </div>

                      <h3
                        className={`flex-1 text-xl font-medium tracking-[-0.025em] transition-colors duration-500 sm:text-2xl lg:text-[28px] ${
                          isActive ? "text-white" : "text-white/75"
                        }`}
                      >
                        {item.title}
                      </h3>

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/45 transition-colors duration-300 group-hover:border-[#C6382B]/60 group-hover:text-[#E4776D]">
                        <FiArrowUpRight size={18} />
                      </div>
                    </Link>

                    {/* Description */}
                    <p
                      className={`mt-4 max-w-xl pl-10 text-sm font-light leading-7 transition-colors duration-500 ${
                        isActive ? "text-white/65" : "text-white/35"
                      }`}
                    >
                      {item.shortDescription}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
