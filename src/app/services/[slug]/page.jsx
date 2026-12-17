import { notFound } from "next/navigation";

import { api } from "@/lib/api";

import ServiceHero from "@/components/services/ServiceHero";
import ServiceIntro from "@/components/services/ServiceIntro";
import ServiceDifference from "@/components/services/ServiceDifference";
import ServiceCTA from "@/components/services/ServiceCTA";
import ServiceProductGrid from "@/components/services/ServiceProductGrid";
import { cache } from "react";


export const dynamic = "force-dynamic";

const getServiceData = cache(async (slug) => {
  try {
    const response = await api.getService(slug);
    return response?.data || null;
  } catch (error) {
    console.error(`Unable to fetch service "${slug}":`, error);
    return null;
  }
});

async function getAllServices() {
  try {
    const response = await api.getServices();
    return Array.isArray(response?.data) ? response.data : [];
  } catch (error) {
    console.error("Services list fetch error:", error);
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = await getServiceData(slug);

  if (!service) return {};

  return {
    title:
      service.seo?.title ||
      `${service.title} | Property Treat Canada`,
    description:
      service.seo?.description ||
      service.shortDescription ||
      service.description ||
      "",
    keywords: service.seo?.keywords || [],
    openGraph: service.seo?.ogImage
      ? {
          images: [service.seo.ogImage],
        }
      : undefined,
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;

  const [service, allServices] = await Promise.all([
    getServiceData(slug),
    getAllServices(),
  ]);

  if (!service) notFound();

  // Exclude the current service from the remaining services list.
  const otherServices = allServices.filter(
    (item) => item.slug !== service.slug && item.enabled !== false,
  );

  return (
    <main className="overflow-x-clip bg-[#F9F8F6] text-[#24211F]">
      {/* 01. Dynamic Hero: title, short description and full description */}
      <ServiceHero service={service} />

      {/* 02. Products / solutions embedded in this service */}
      <ServiceProductGrid service={service} />

      {/* 03. All other services from MongoDB */}
      <ServiceIntro otherServices={otherServices} />

      {/* 04. Why Property Treat */}
      <ServiceDifference />

      {/* 05. Final CTA */}
      <ServiceCTA service={service} />
    </main>
  );
}



// import { notFound } from "next/navigation";

// import { serviceDetails } from "@/data/serviceDetails";

// import ServiceHero from "@/components/services/ServiceHero";
// import ServiceIntro from "@/components/services/ServiceIntro";
// import ServiceDifference from "@/components/services/ServiceDifference";
// import ServiceCTA from "@/components/services/ServiceCTA";
// import ServiceProductGrid from "@/components/services/ServiceProductGrid";

// export function generateStaticParams() {
//   return serviceDetails.map((service) => ({
//     slug: service.slug,
//   }));
// }

// export async function generateMetadata({ params }) {
//   const { slug } = await params;

//   const service = serviceDetails.find(
//     (item) => item.slug === slug
//   );

//   if (!service) return {};

//   return {
//     title: `${service.title} | Property Treat Canada`,
//     description: service.description,
//   };
// }

// export default async function ServiceDetailPage({ params }) {
//   const { slug } = await params;

//   const service = serviceDetails.find(
//     (item) => item.slug === slug
//   );

//   if (!service) notFound();

//   // Prevent passing React icon functions to Client Components
//   const safeService = {
//     ...service,
//     icon: undefined,
//   };

//   return (
//     <main className="overflow-hidden bg-[#F9F8F6] text-[#24211F]">

//       {/* 01. HERO */}
//       <ServiceHero service={safeService} />

//       {/* 02. PRODUCT IMAGE GRID */}
//       <ServiceProductGrid service={safeService} />

//       {/* 03. INTRODUCTION */}
//       <ServiceIntro service={safeService} />

//       {/* 04. WHY PROPERTY TREAT */}
//       <ServiceDifference />

//       {/* 05. FINAL CTA */}
//       <ServiceCTA service={safeService} />

//     </main>
//   );
// }
