
"use client";

import { useCallback, useEffect, useRef } from "react";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, A11y } from "swiper/modules";

import {
  FiArrowUpRight,
  FiArrowLeft,
  FiArrowRight,
} from "react-icons/fi";

import { useSiteData } from "@/context/SiteDataContext";

import "swiper/css";

const PLACEHOLDER_IMAGE = "/images/hero-1.jpg";

const API_ORIGIN = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"
).replace(/\/api\/?$/, "");

const getImageUrl = (image) => {
  if (!image || typeof image !== "string") {
    return PLACEHOLDER_IMAGE;
  }

  const value = image.trim();

  if (!value) return PLACEHOLDER_IMAGE;

    // Replace the old API domain in previously saved image URLs
  if (value.includes("propertyserver.dp.digitalpaaji.com")) {
    return value.replace(
      "propertyserver.dp.digitalpaaji.com",
      "api.propertytreat.ca"
    );
  }
  
  if (
    value.startsWith("http://") ||
    value.startsWith("https://") ||
    value.startsWith("data:")
  ) {
    return value;
  }

  return `${API_ORIGIN}/${value.replace(/^\/+/, "")}`;
};

export default function ServicesShowcase({ settings = {} }) {
  const swiperRef = useRef(null);
  const resumeTimer = useRef(null);

const DEFAULT_CONTENT = {
  eyebrow: "PROPERTY TREAT CANADA",
  heading: "Everything your property needs.",
  highlight: "All under one roof.",
  description:
    "From smart security and glass protection to custom interiors and intelligent automation, discover solutions designed around your property.",
  label: "Our Solutions",
  exploreText: "Explore All",
  exploreLink: "/",
  bottomText: "Discover all our property solutions",
};

const content = {
  ...DEFAULT_CONTENT,
  ...settings,
};

  const {
    services,
    servicesLoading,
    servicesError,
  } = useSiteData();

  const serviceList = Array.isArray(services)
    ? services.filter((service) => service.enabled !== false)
    : [];

  const handleInteraction = useCallback(() => {
    const swiper = swiperRef.current;

    if (!swiper || swiper.destroyed || !swiper.autoplay) return;

    swiper.autoplay.stop();
    clearTimeout(resumeTimer.current);

    resumeTimer.current = setTimeout(() => {
      const currentSwiper = swiperRef.current;

      if (currentSwiper && !currentSwiper.destroyed && currentSwiper.autoplay) {
        currentSwiper.autoplay.start();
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
      <div className="mx-4 overflow-hidden md:mx-12 lg:mx-24 xl:mx-40">

        <div className="mb-9 flex flex-col justify-between gap-6 md:mb-12 md:flex-row md:items-end">
          <div className="max-w-4xl">
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E76425]">
              {content.eyebrow}
            </p>

            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.12] tracking-[-0.045em] text-[#24211F]">
              {content.heading}
              <span className="text-[#E76425]">
                {" "}{content.highlight}
              </span>
            </h2>

            <p className="mt-3 max-w-2xl text-[12px] leading-6 text-[#77716C] md:text-[13px]">
              {content.description}
            </p>
          </div>

          {/* <Link
            href={content.exploreLink}
            className="group flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#E76425] py-2 pl-5 pr-2 text-[11px] font-semibold uppercase tracking-wide text-white transition-colors duration-300 hover:bg-[#211D1B]"
          >
            {content.exploreText}

            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#E76425] transition-transform duration-300 group-hover:rotate-45">
              <FiArrowUpRight size={17} />
            </span>
          </Link> */}
        </div>

        <div className="mb-3 flex items-center justify-between">
          <span className="text-[10px] font-medium text-[#36312D]">
  {content.label}
          </span>

          <span className="text-[10px] text-[#96908A]">
            01 — {String(serviceList.length).padStart(2, "0")}
          </span>
        </div>

        {servicesLoading && (
          <p className="py-10 text-sm text-[#77716C]">
            Loading services...
          </p>
        )}

        {!servicesLoading && servicesError && (
          <p className="py-10 text-sm text-red-600">
            Unable to load services. Please try again later.
          </p>
        )}

        {!servicesLoading && !servicesError && serviceList.length === 0 && (
          <p className="py-10 text-sm text-[#77716C]">
            No services are currently available.
          </p>
        )}

        {!servicesLoading && !servicesError && serviceList.length > 0 && (
          <>
            <Swiper
              modules={[Autoplay, A11y]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              onTouchStart={handleInteraction}
              slidesPerView={1.12}
              spaceBetween={14}
              speed={850}
              loop={serviceList.length > 3}
              watchOverflow
              grabCursor
              slidesPerGroup={1}
              autoplay={{
                delay: 3500,
                disableOnInteraction: true,
                pauseOnMouseEnter: true,
              }}
              breakpoints={{
                480: { slidesPerView: 1.6, spaceBetween: 18 },
                640: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 24 },
                1400: { slidesPerView: 3, spaceBetween: 28 },
              }}
              className="services-swiper !overflow-visible"
            >
              {serviceList.map((service, index) => {
                const media = service.cardMedia || {};

                const comparison = (
                  Array.isArray(service.beforeAfter)
                    ? service.beforeAfter
                    : []
                )
                  .filter((item) => item.enabled !== false)
                  .sort((a, b) => (a.order || 0) - (b.order || 0))[0];

                const defaultImage = getImageUrl(
                  media.defaultImage ||
                  service.image ||
                  service.images?.main
                );

                const beforeImage = getImageUrl(
                  media.beforeImage || comparison?.beforeImage
                );

                const afterImage = getImageUrl(
                  media.afterImage || comparison?.afterImage
                );

                const useBeforeAfter =
                  media.mode === "beforeAfter" &&
                  Boolean(
                    (media.beforeImage || comparison?.beforeImage) &&
                    (media.afterImage || comparison?.afterImage)
                  );

                const imageOne = useBeforeAfter
                  ? beforeImage
                  : defaultImage;

                const imageTwo = useBeforeAfter
                  ? afterImage
                  : defaultImage;

                return (
                  <SwiperSlide
                    key={service._id || service.slug}
                    className="h-auto"
                  >
                    <article className="group h-full">
                      <Link
                        href={`/services/${service.slug}`}
                        className="group/image relative block aspect-[4/4.7] overflow-hidden rounded-[12px] bg-[#E9E5E0]"
                      >
                        <img
                          src={imageOne}
                          alt={`${service.title} before`}
                          loading={index < 3 ? "eager" : "lazy"}
                          onError={(e) => {
                            e.currentTarget.src = PLACEHOLDER_IMAGE;
                          }}
                          className="absolute inset-0 h-full w-full object-cover"
                        />

                        {useBeforeAfter && (
                          <>
                            <div className="absolute inset-0 hidden overflow-hidden transition-[clip-path] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] [clip-path:inset(0_100%_0_0)] group-hover/image:[clip-path:inset(0_0_0_0)] md:block">
                              <img
                                src={imageTwo}
                                alt={`${service.title} after`}
                                loading="lazy"
                                onError={(e) => {
                                  e.currentTarget.src = PLACEHOLDER_IMAGE;
                                }}
                                className="absolute inset-0 h-full w-full object-cover"
                              />
                            </div>

                            <img
                              src={imageTwo}
                              alt={`${service.title} after`}
                              loading="lazy"
                              onError={(e) => {
                                e.currentTarget.src = PLACEHOLDER_IMAGE;
                              }}
                              className="absolute inset-0 h-full w-full object-cover md:hidden"
                            />
                          </>
                        )}

                        <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover/image:bg-black/10" />

                        <div className="absolute left-0 top-0 z-20 rounded-br-[12px] bg-[#F9F8F6] pb-2 pr-3">
                          <span className="inline-flex items-center bg-white px-3 py-1.5 text-[9px] font-medium tracking-wide text-[#292522]">
                            {service.title}
                          </span>
                        </div>

                        {useBeforeAfter && (
                          <div className="absolute bottom-3 left-3 z-20 hidden gap-2 md:flex">
                            <span className="rounded-full bg-black/50 px-3 py-1 text-[9px] text-white">
                              Before
                            </span>
                            <span className="rounded-full bg-[#E76425] px-3 py-1 text-[9px] text-white">
                              Hover to see after
                            </span>
                          </div>
                        )}

                        <div className="absolute bottom-0 right-0 z-20 rounded-tl-[16px] bg-[#F9F8F6] pb-0 pl-3 pt-2">
                          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-[9px] font-semibold text-[#292522] transition-all duration-300 group-hover/image:bg-[#E76425] group-hover/image:text-white">
                            Explore
                            <FiArrowUpRight size={13} />
                          </span>
                        </div>
                      </Link>

                      <div className="px-1 pt-3">
                        <p className="text-[11px] leading-[1.7] text-[#77716C]">
                          {service.blurb ||
                            service.shortDescription ||
                            service.description}
                        </p>

                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-[9px] uppercase tracking-[0.12em] text-[#A09A94]">
                            {service.pillar || service.category}
                          </span>

                          <span className="text-[9px] text-[#A09A94]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </div>
                    </article>
                  </SwiperSlide>
                );
              })}
            </Swiper>

            <div className="mt-8 flex items-center justify-between border-t border-[#E5E0DA] pt-5">
              <p className="text-[10px] tracking-wide text-[#827B74]">
                 {content.bottomText}
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous services"
                  onClick={() => {
                    handleInteraction();
                    swiperRef.current?.slidePrev();
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DAD4CE] text-[#34302C] transition-all hover:border-[#E76425] hover:bg-[#E76425] hover:text-white"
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
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DAD4CE] text-[#34302C] transition-all hover:border-[#E76425] hover:bg-[#E76425] hover:text-white"
                >
                  <FiArrowRight size={15} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
