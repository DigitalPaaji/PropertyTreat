
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

export default function ServiceCTA({ service }) {
  return (
    <section className="bg-[#211D1B] px-5 py-20 text-white md:px-12 md:py-28 lg:px-24 xl:px-40">
      <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-10 md:flex-row md:items-end">

        <div className="max-w-3xl">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e76225be]">
            LET'S IMPROVE YOUR PROPERTY
          </p>

          <h2 className="text-[clamp(2.5rem,5vw,5rem)] font-medium leading-[1.05] tracking-[-0.055em]">
            Have a project in mind?
            <span className="text-[#E76425]">
              {" "}Let's make it happen.
            </span>
          </h2>

          <p className="mt-6 max-w-lg text-[13px] leading-7 text-white/55">
            Looking for {service.title.toLowerCase()} solutions?
            Tell us what you need, and let's explore the right options
            for your property.
          </p>
        </div>

        <Link
          href="/contact"
          className="group flex w-fit shrink-0 items-center gap-4 rounded-full bg-[#E76425] py-2 pl-6 pr-2 text-[10px] font-semibold uppercase tracking-wider transition hover:bg-white hover:text-[#211D1B]"
        >
          Get In Touch

          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#E76425] transition group-hover:rotate-45">
            <FiArrowUpRight size={18} />
          </span>
        </Link>

      </div>
    </section>
  );
}
