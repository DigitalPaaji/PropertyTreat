import Image from "next/image";

export default function ServiceProductGrid({ service }) {
  const products = service.services || [];

  if (!products.length) return null;

  return (
    <section className="px-5 py-20 md:px-12 md:py-28 lg:px-24 xl:px-40">
      <div className="mx-auto max-w-[1500px]">
        {/* Product Grid */}
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => {
            const item =
              typeof product === "string" ? { title: product } : product;

            const image =
              item.image ||
              service.images?.main ||
              service.image ||
              service.hero?.image ||
              "/images/product-placeholder.jpg";
            return (
              <article key={`${item.title}-${index}`} className="group">
                {/* Product Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE7E2]">
                  <Image
                    src={image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

                  <span className="absolute bottom-4 left-4 bg-white/90 px-3 py-2 text-[9px] font-bold tracking-[0.15em] text-[#24211F]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Product Title */}
                <div className="flex items-center justify-between gap-4 border-b border-[#24211F]/10 py-5">
                  <h3 className="text-sm font-semibold leading-6 text-[#24211F] transition-colors duration-300 group-hover:text-[#E76425] md:text-base">
                    {item.title}
                  </h3>

                  <span className="shrink-0 text-lg text-[#E76425] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                    ↗
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Note */}
        <div className="mt-16 flex flex-col gap-5 border-t border-[#24211F]/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-lg text-xs leading-6 text-[#24211F]/50">
            Looking for something specific? We offer customized solutions based
            on your property, requirements and preferences.
          </p>

          <a
            href="/contact"
            className="w-fit border-b border-[#E76425] pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#E76425] transition-all hover:pr-2"
          >
            Discuss Your Project ↗
          </a>
        </div>
      </div>
    </section>
  );
}
