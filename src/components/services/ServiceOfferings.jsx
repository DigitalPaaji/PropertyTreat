
import { FiCheck, FiArrowUpRight } from "react-icons/fi";

export default function ServiceOfferings({ service }) {
  return (
    <section className="bg-[#F0EDE8] px-5 py-20 md:px-12 md:py-28 lg:px-24 xl:px-40">
      <div className="mx-auto max-w-[1500px]">

        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E76425]">
              EXPLORE OUR SOLUTIONS
            </p>

            <h2 className="max-w-2xl text-[clamp(2.3rem,4.5vw,4.5rem)] font-medium leading-[1.08] tracking-[-0.055em]">
              Everything included in{" "}
              <span className="text-[#E76425]">
                {service.title}.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-[12px] leading-7 text-[#77716C]">
            Discover our range of products, installations and solutions
            designed for residential and commercial spaces.
          </p>
        </div>

        <div className="grid grid-cols-1 border-l border-t border-[#DCD5CD] sm:grid-cols-2 lg:grid-cols-3">
          {service.services.map((item, index) => (
            <div
              key={item}
              className="group flex min-h-[120px] items-start justify-between gap-4 border-b border-r border-[#DCD5CD] bg-transparent p-6 transition duration-300 hover:bg-[#F9F8F6] md:p-8"
            >
              <div className="flex gap-4">
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#E76425] transition group-hover:bg-[#E76425] group-hover:text-white">
                  <FiCheck size={14} />
                </span>

                <div>
                  <p className="mb-2 text-[9px] tracking-[0.15em] text-[#A49C94]">
                    {String(index + 1).padStart(2, "0")}
                  </p>

                  <h3 className="text-[13px] font-medium leading-6 text-[#34302C]">
                    {item}
                  </h3>
                </div>
              </div>

              <FiArrowUpRight
                size={16}
                className="mt-2 shrink-0 text-[#E76425] opacity-0 transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
              />
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[10px] uppercase tracking-[0.15em] text-[#8A827A]">
            {service.services.length} SOLUTIONS AVAILABLE
          </p>

          <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#E76425]">
            PROPERTY TREAT CANADA
          </p>
        </div>
      </div>
    </section>
  );
}
