"use client";

import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

import MaskedHeading from "../home/MaskedHeading";
import Fade from "../ui/Fade";

export default function ServiceHero({ service }) {
  if (!service) return null;

  const heading = service.hero?.heading || service.title || "Our Services";

  const shortDescription =
    service.shortDescription ||
    service.hero?.subheading ||
    "";

  const fullDescription = service.description || "";

  const serviceNumber = service.number || "01";

  return (
    <section className="relative overflow-hidden bg-white px-5 pb-16 pt-32 text-ink md:px-12 md:pb-24 md:pt-40 lg:px-24 xl:px-40">
      <div className="mx-auto max-w-[1500px]">
        {/* Breadcrumb */}
        <Fade>
          <div className="mb-16 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/40">
            <Link href="/" className="transition hover:text-brand">
              Home
            </Link>

            <span>/</span>

            <Link href="/services" className="transition hover:text-brand">
              Services
            </Link>

            <span>/</span>

            <span className="text-brand">{service.title}</span>
          </div>
        </Fade>

        {/* Main Heading and Short Description */}
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.65fr]">
          <div>
            <div className="max-w-5xl">
              <MaskedHeading
                text={`${heading.replace(/[.]$/, "")}.`}
                mediaType="video"
                src={service.hero?.backgroundVideo || "/reel.mp4"}
                poster={
                  service.hero?.image ||
                  service.image ||
                  "/images/hero-1.jpg"
                }
                fillScale={1.3}
                parallax={25}
                reveal="scale"
                trigger="view"
                spotlight
                spotlightRadius={180}
                outline
              />
            </div>
          </div>

          {/* Short Description */}
          <Fade y={30} delay={0.15}>
            <div className="pb-2 lg:pl-8">
              {shortDescription && (
                <p className="max-w-lg text-[14px] leading-8 text-ink/60 md:text-[15px]">
                  {shortDescription}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  href={service.hero?.buttonLink || service.cta?.buttonLink || "/contact"}
                  className="group inline-flex items-center gap-4 border-b border-brand pb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-brand transition hover:gap-6"
                >
                  {service.hero?.buttonText ||
                    service.cta?.buttonText ||
                    "Request a Quote"}

                  <FiArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </div>
            </div>
          </Fade>
        </div>

        {/* Full Description */}
        {fullDescription && (
          <Fade>
            <div className="mt-16 max-w-4xl border-t border-ink/10 pt-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand">
                About This Solution
              </p>

              <p className="mt-5 whitespace-pre-line text-sm leading-8 text-ink/65 md:text-base md:leading-9">
                {fullDescription}
              </p>
            </div>
          </Fade>
        )}

        {/* Bottom Information */}
        <Fade>
          <div className="mt-20 grid gap-8 border-t border-ink/10 pt-7 sm:grid-cols-2 sm:items-center">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-ink/40">
                {serviceNumber} / SERVICE COLLECTION
              </p>

              <p className="mt-3 text-sm text-ink/70">
                Protect <span className="text-brand">·</span>
                Secure <span className="text-brand">·</span>
                Style <span className="text-brand">·</span>
                Automate
              </p>
            </div>

            <div className="sm:text-right">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-ink/40">
                {service.category || "RESIDENTIAL & COMMERCIAL"}
              </p>

              <p className="mt-3 text-sm text-ink/60">
                Thoughtful solutions for better spaces.
              </p>
            </div>
          </div>
        </Fade>
      </div>
    </section>
  );
}