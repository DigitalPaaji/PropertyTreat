
import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";

export default function ServiceCategoryGrid({
  services = [],
  title = "Our Services",
  description = "",
}) {
  const items = Array.isArray(services) ? services : [];

  return (
    <section className="bg-[#F9F8F6] px-5 py-20 text-[#24211F] md:px-12 lg:px-20 lg:py-28">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-12 max-w-2xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E76425]">
            Explore Our Solutions
          </p>

          <h2 className="mt-4 text-3xl font-medium tracking-tight sm:text-4xl">
            {title}
          </h2>

          {description && (
            <p className="mt-4 text-sm leading-7 text-[#77716A]">
              {description}
            </p>
          )}
        </div>

        {items.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((service) => (
              <Link
                key={service._id || service.slug}
                href={`/services/${service.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#EAE8E3] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F0EDE8]">
                  {(service.cardMedia?.defaultImage ||
                    service.image ||
                    service.images?.main ||
                    service.hero?.image) ? (
                    <img
                      src={
                        service.cardMedia?.defaultImage ||
                        service.image ||
                        service.images?.main ||
                        service.hero?.image
                      }
                      alt={service.title || "Property solution"}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-[#99938B]">
                      Image coming soon
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E76425]">
                      {service.number || "SERVICE"}
                    </span>

                    <FiArrowUpRight
                      size={19}
                      className="text-[#E76425] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>

                  <h3 className="text-xl font-semibold text-[#252321]">
                    {service.title}
                  </h3>

                  {service.shortDescription && (
                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-[#77716A]">
                      {service.shortDescription}
                    </p>
                  )}

                  <span className="mt-6 inline-block border-b border-[#E76425]/40 pb-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#E76425]">
                    Explore Service
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#DCD7CF] bg-white p-12 text-center">
            <h3 className="text-lg font-semibold">
              Services coming soon
            </h3>
            <p className="mt-2 text-sm text-[#85817C]">
              We are currently updating this collection.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}