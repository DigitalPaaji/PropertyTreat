
const highlights = [
  {
    number: "01",
    title: "Connected Expertise",
    description:
      "Different property specialties brought together through one company.",
  },
  {
    number: "02",
    title: "Spaces That Work Better",
    description:
      "Thoughtful improvements that balance functionality, comfort and appearance.",
  },
  {
    number: "03",
    title: "A Unified Experience",
    description:
      "One point of contact for a wide range of residential and commercial property needs.",
  },
];

export default function ServiceDifference() {
  return (
    <section className="overflow-hidden bg-[#F4F2ED] px-5 py-20 md:px-12 md:py-28 lg:px-24 xl:px-40">
      <div className="mx-auto max-w-[1500px]">

        {/* Section Heading */}
        <div className="mb-14 flex flex-col gap-5 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C6382B]">
              ABOUT PROPERTY TREAT CANADA
            </p>

            <h2 className="max-w-3xl text-[clamp(2.8rem,6vw,6rem)] font-medium leading-[0.98] tracking-[-0.065em] text-[#1B1B1B]">
              One property.
              <br />
              <span className="text-[#C6382B]">
                Every possibility.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-[13px] leading-7 text-[#77716C] md:pb-2">
            A smarter way to bring different property improvement
            specialties together, under one trusted name.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">

          {/* Image */}
          <div className="group relative min-h-[360px] overflow-hidden bg-[#E5E0DA] md:min-h-[520px]">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
              alt="Modern residential property interior"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7 text-white md:bottom-10 md:left-10">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/70">
                PROPERTY TREAT CANADA
              </p>
              <p className="mt-3 max-w-md text-2xl font-medium leading-tight tracking-tight md:text-3xl">
                Protect. Secure. Style. Automate.
              </p>
            </div>
          </div>

          {/* Text Content */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="max-w-xl text-[15px] leading-8 text-[#625D58] md:text-[16px]">
                Property Treat Canada brings together the expertise of
                multiple property specialists under one brand.
                Instead of coordinating with different companies for
                different improvements, customers can work with one
                team for a more connected property experience.
              </p>

              <p className="mt-5 max-w-xl text-[13px] leading-7 text-[#77716C]">
                From making spaces smarter and safer to transforming
                surfaces and enhancing their appearance, our approach
                is built around making residential and commercial
                properties work better.
              </p>
            </div>

            {/* Highlights */}
            <div className="mt-12 border-t border-[#DDD7CF]">
              {highlights.map((item) => (
                <div
                  key={item.number}
                  className="group grid grid-cols-[38px_1fr] gap-5 border-b border-[#DDD7CF] py-6 transition-colors duration-300 hover:border-[#C6382B]"
                >
                  <span className="pt-1 text-[11px] text-[#C6382B]">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="text-[16px] font-medium tracking-tight text-[#24211F] transition-colors duration-300 group-hover:text-[#C6382B]">
                      {item.title}
                    </h3>

                    <p className="mt-2 max-w-md text-[12px] leading-6 text-[#77716C]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="/about"
              className="mt-9 inline-flex w-fit items-center gap-4 border-b border-[#C6382B] pb-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#24211F] transition-colors duration-300 hover:text-[#C6382B]"
            >
              Discover Our Approach
              <span className="text-lg">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
