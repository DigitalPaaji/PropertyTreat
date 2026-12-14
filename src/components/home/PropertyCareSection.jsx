
"use client";

import MaskedHeading from "./MaskedHeading";
import { FiArrowUpRight } from "react-icons/fi";

export default function PropertyCareSection() {
  return (
    <section className="relative overflow-hidden bg-[#F4F2ED] px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-[1400px]">

     
        {/* Masked video heading */}
        <div className="relative py-10 md:py-16">
          <MaskedHeading
            text="Designed in the details"
            mediaType="video"
            src="/reel.mp4"
            poster="/images/hero-1.jpg"
            fillScale={1.3}
            parallax={34}
            reveal="scale"
            trigger="view"
            spotlight
            spotlightRadius={180}
            outline
          />
        </div>

        {/* Bottom content */}
        <div className="mt-12 flex flex-col justify-between gap-8 border-t border-[#101C2B]/15 pt-8 md:flex-row md:items-center">
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-xs font-medium uppercase tracking-wider text-[#101C2B]/65">
            <span>Protection</span>
            <span>Maintenance</span>
            <span>Enhancement</span>
            <span>Peace of Mind</span>
          </div>

          <a
            href="/contact"
            className="group inline-flex w-fit items-center gap-4 rounded-full bg-[#C6382B] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#101C2B]"
          >
            Explore Property Care
            <FiArrowUpRight
              size={19}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </div>

      </div>
    </section>
  );
}
