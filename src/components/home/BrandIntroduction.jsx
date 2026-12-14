
"use client";

import { useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, A11y } from "swiper/modules";
import { FiArrowUpRight, FiArrowLeft, FiArrowRight } from "react-icons/fi";

import { services } from "@/data/services";

import "swiper/css";

const serviceImages = {
  "smart-security": {
    first: "/images/commercial/before1.webp",
    second: "/images/commercial/after1.webp",
  },
  "window-films": {
    first: "/images/commercial/before.webp",
    second: "/images/commercial/after.webp",
  },
  "surface-protection": {
    first: "/images/residential/before.webp",
    second: "/images/residential/afterlight.webp",
  },
  wraps: {
    first: "/images/residential/before.webp",
    second: "/images/residential/after.webp",
  },
  "signs-decals": {
    first: "/images/residential/before.webp",
    second: "/images/residential/afterlight.webp",
  },
  blinds: {
    first: "/images/commercial/before1.webp",
    second: "/images/commercial/after1.webp",
  },
  "smart-lighting": {
    first: "/images/commercial/before1.webp",
    second: "/images/commercial/after1.webp",
  },
  "audio-entertainment": {
    first: "/images/commercial/before1.webp",
    second: "/images/commercial/after1.webp",
  }, 
  "smart-home": {
    first: "/images/commercial/before1.webp",
    second: "/images/commercial/after1.webp",
  },
  "property-care": {
    first: "/images/commercial/before1.webp",
    second: "/images/commercial/after1.webp",
  },
  "commercial-solutions": {
    first: "/images/commercial/before1.webp",
    second: "/images/commercial/after1.webp",
  },
};

export default function ServicesShowcase() {
  const swiperRef = useRef(null);
  const resumeTimer = useRef(null);

  // Pause autoplay on interaction and resume after 3 seconds
  const handleInteraction = useCallback(() => {
    const swiper = swiperRef.current;

    if (!swiper || swiper.destroyed) return;

    swiper.autoplay.stop();

    clearTimeout(resumeTimer.current);

    resumeTimer.current = setTimeout(() => {
      if (swiperRef.current && !swiperRef.current.destroyed) {
        swiperRef.current.autoplay.start();
      }
    }, 3000);
  }, []);

  useEffect(() => {
    return () => clearTimeout(resumeTimer.current);
  }, []);

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#F9F8F6] py-20 md:py-28"
    >
      <div className="overflow-hidden mx-4 md:mx-12 lg:mx-24 xl:mx-40 2xl:mx-52">

        {/* TOP HEADER */}
        <div className="mb-9 flex flex-col justify-between gap-6 md:mb-12 md:flex-row md:items-end">

          <div className="max-w-4xl">

            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A92D27]">
              PROPERTY TREAT CANADA
            </p>

            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.12] tracking-[-0.045em] text-[#24211F]">
              Everything your property needs.
              <span className="text-[#A92D27]">
                {" "}All under one roof.
              </span>
            </h2>

            <p className="mt-3 max-w-2xl text-[12px] leading-6 text-[#77716C] md:text-[13px]">
              From smart security and glass protection to custom interiors
              and intelligent automation, discover solutions designed
              around your property.
            </p>

          </div>

          <Link
            href="/services"
            className="group flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#A92D27] py-2 pl-5 pr-2 text-[11px] font-semibold uppercase tracking-wide text-white transition-colors duration-300 hover:bg-[#211D1B]"
          >
            Explore All
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#A92D27] transition-transform duration-300 group-hover:rotate-45">
              <FiArrowUpRight size={17} />
            </span>
          </Link>

        </div>

        {/* SMALL CATEGORY LABEL - REFERENCE STYLE */}
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[10px] font-medium text-[#36312D]">
            Our Solutions
          </span>

          <span className="text-[10px] text-[#96908A]">
            01 — {String(services.length).padStart(2, "0")}
          </span>
        </div>

        {/* SERVICES SWIPER */}
        <Swiper
          modules={[Autoplay, A11y]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onTouchStart={handleInteraction}
          slidesPerView={1.12}
          spaceBetween={14}
          speed={850}
          loop={true}
          watchOverflow={true}
          grabCursor={true}
          slidesPerGroup={1}
          autoplay={{
            delay: 3500,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            480: {
              slidesPerView: 1.6,
              spaceBetween: 18,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
            1400: {
              slidesPerView: 3,
              spaceBetween: 28,
            },
          }}
          className="services-swiper !overflow-visible"
        >

         {services.map((service, index) => (
  <SwiperSlide key={service.slug} className="h-auto">
    <article className="group h-full">


{/* IMAGE CARD */}
<Link
  href={`/services/${service.slug}`}
  className="group/image relative block aspect-[4/4.7] overflow-hidden rounded-[12px] bg-[#E9E5E0]"
>
  {/* IMAGE 1 - DEFAULT */}
  <img
    src={serviceImages[service.slug]?.first}
    alt={service.title}
    loading={index < 3 ? "eager" : "lazy"}
    className="absolute inset-0 h-full w-full object-cover"
  />

  {/* IMAGE 2 - REVEALS FROM LEFT TO RIGHT */}
  <div
    className="absolute inset-0 overflow-hidden transition-[clip-path] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] [clip-path:inset(0_100%_0_0)] group-hover/image:[clip-path:inset(0_0_0_0)] md:block hidden"
  >
    <img
      src={serviceImages[service.slug]?.second}
      alt={`${service.title} alternate view`}
      loading="lazy"
      className="absolute inset-0 h-full w-full object-cover"
    />
  </div>

  {/* MOBILE - SHOW IMAGE 2 */}
  <img
    src={serviceImages[service.slug]?.second}
    alt={`${service.title} alternate view`}
    loading="lazy"
    className="absolute inset-0 h-full w-full object-cover md:hidden"
  />

  {/* IMAGE OVERLAY */}
  <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover/image:bg-black/10" />

  {/* TOP LEFT LABEL */}
  <div className="absolute left-0 top-0 z-20 rounded-br-[12px] bg-[#F9F8F6] pb-2 pr-3">
    <span className="inline-flex items-center bg-white px-3 py-1.5 text-[9px] font-medium tracking-wide text-[#292522]">
      {service.title}
    </span>
  </div>

  {/* BOTTOM RIGHT EXPLORE */}
  <div className="absolute bottom-0 right-0 z-20 rounded-tl-[16px] bg-[#F9F8F6] pb-0 pl-3 pt-2">
    <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[9px] font-semibold text-[#292522] transition-all duration-300 group-hover/image:bg-[#A92D27] group-hover/image:text-white">
      Explore
      <FiArrowUpRight size={13} />
    </span>
  </div>
</Link>

      {/* DESCRIPTION */}
      <div className="px-1 pt-3">

        <p className="text-[11px] leading-[1.7] text-[#77716C]">
          {service.blurb}
        </p>

        <div className="mt-2 flex items-center justify-between">
          <span className="text-[9px] uppercase tracking-[0.12em] text-[#A09A94]">
            {service.pillar}
          </span>

          <span className="text-[9px] text-[#A09A94]">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

      </div>

    </article>
  </SwiperSlide>
))}

        </Swiper>

        {/* BOTTOM CONTROLS */}
        <div className="mt-8 flex items-center justify-between border-t border-[#E5E0DA] pt-5">

          <p className="text-[10px] tracking-wide text-[#827B74]">
            Discover all our property solutions
          </p>

          <div className="flex items-center gap-2">

            <button
              type="button"
              aria-label="Previous services"
              onClick={() => {
                handleInteraction();
                swiperRef.current?.slidePrev();
              }}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DAD4CE] text-[#34302C] transition-all hover:border-[#A92D27] hover:bg-[#A92D27] hover:text-white"
            >
              <FiArrowLeft size={15} />
            </button>

            <button
              type="button"
              aria-label="Next services"
              onClick={() => {
                handleInteraction();
                swiperRef.current?.slideNext();
              }}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DAD4CE] text-[#34302C] transition-all hover:border-[#A92D27] hover:bg-[#A92D27] hover:text-white"
            >
              <FiArrowRight size={15} />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}
