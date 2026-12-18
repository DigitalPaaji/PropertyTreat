
import { cache } from "react";
import { notFound } from "next/navigation";

import { api } from "@/lib/api";

import ServiceHero from "@/components/services/ServiceHero";
import ServiceProductGrid from "@/components/services/ServiceProductGrid";
import ServiceIntro from "@/components/services/ServiceIntro";
import ServiceDifference from "@/components/services/ServiceDifference";
import ServiceCTA from "@/components/services/ServiceCTA";

// Fetch fresh service data on every request.
export const dynamic = "force-dynamic";

// Reuse the same service request between the page and metadata.
const getServiceData = cache(async (slug) => {
  try {
    const response = await api.getService(slug);

    return response?.data || null;
  } catch (error) {
    console.error(`Unable to fetch service "${slug}":`, error);
    return null;
  }
});

// Fetch all services.
const getAllServices = cache(async () => {
  try {
    const response = await api.getServices();

    return Array.isArray(response?.data)
      ? response.data
      : [];
  } catch (error) {
    console.error("Services list fetch error:", error);
    return [];
  }
});

// Dynamic SEO metadata.
export async function generateMetadata({ params }) {
  const { slug } = await params;

  const service = await getServiceData(slug);

  if (!service) {
    return {
      title: "Service Not Found | Property Treat Canada",
    };
  }

  const title =
    service.seo?.title ||
    `${service.title} | Property Treat Canada`;

  const description =
    service.seo?.description ||
    service.shortDescription ||
    service.description ||
    "Explore smart property solutions from Property Treat Canada.";

  return {
    title,
    description,

    keywords: Array.isArray(service.seo?.keywords)
      ? service.seo.keywords
      : [],

    openGraph: {
      title,
      description,
      ...(service.seo?.ogImage
        ? {
            images: [service.seo.ogImage],
          }
        : {}),
    },
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;

  const [service, allServices] = await Promise.all([
    getServiceData(slug),
    getAllServices(),
  ]);

  if (!service || service.enabled === false) {
    notFound();
  }

  // Only show enabled services other than the current service.
  const otherServices = allServices.filter(
    (item) =>
      item &&
      item.slug !== service.slug &&
      item.enabled !== false
  );

  return (
    <main className="min-h-screen overflow-x-clip bg-[#F9F8F6] text-[#24211F]">
      {/* 01. Service hero */}
      <ServiceHero service={service} />

      {/* 02. Products and solutions */}
      <ServiceProductGrid service={service} />

      {/* 03. Explore other services */}
      <ServiceIntro otherServices={otherServices} />

      {/* 04. Why Property Treat */}
      <ServiceDifference />

      {/* 05. Final call to action */}
      <ServiceCTA service={service} />
    </main>
  );
}




// import { notFound } from "next/navigation";

// import { api } from "@/lib/api";

// import ServiceHero from "@/components/services/ServiceHero";
// import ServiceIntro from "@/components/services/ServiceIntro";
// import ServiceDifference from "@/components/services/ServiceDifference";
// import ServiceCTA from "@/components/services/ServiceCTA";
// import ServiceProductGrid from "@/components/services/ServiceProductGrid";
// import { cache } from "react";


// export const dynamic = "force-dynamic";

// const getServiceData = cache(async (slug) => {
//   try {
//     const response = await api.getService(slug);
//     return response?.data || null;
//   } catch (error) {
//     console.error(`Unable to fetch service "${slug}":`, error);
//     return null;
//   }
// });

// async function getAllServices() {
//   try {
//     const response = await api.getServices();
//     return Array.isArray(response?.data) ? response.data : [];
//   } catch (error) {
//     console.error("Services list fetch error:", error);
//     return [];
//   }
// }

// export async function generateMetadata({ params }) {
//   const { slug } = await params;
//   const service = await getServiceData(slug);

//   if (!service) return {};

//   return {
//     title:
//       service.seo?.title ||
//       `${service.title} | Property Treat Canada`,
//     description:
//       service.seo?.description ||
//       service.shortDescription ||
//       service.description ||
//       "",
//     keywords: service.seo?.keywords || [],
//     openGraph: service.seo?.ogImage
//       ? {
//           images: [service.seo.ogImage],
//         }
//       : undefined,
//   };
// }

// export default async function ServiceDetailPage({ params }) {
//   const { slug } = await params;

//   const [service, allServices] = await Promise.all([
//     getServiceData(slug),
//     getAllServices(),
//   ]);

//   if (!service) notFound();

//   // Exclude the current service from the remaining services list.
//   const otherServices = allServices.filter(
//     (item) => item.slug !== service.slug && item.enabled !== false,
//   );

//   return (
//     <main className="overflow-x-clip bg-[#F9F8F6] text-[#24211F]">
//       {/* 01. Dynamic Hero: title, short description and full description */}
//       <ServiceHero service={service} />

//       {/* 02. Products / solutions embedded in this service */}
//       <ServiceProductGrid service={service} />

//       {/* 03. All other services from MongoDB */}
//       <ServiceIntro otherServices={otherServices} />

//       {/* 04. Why Property Treat */}
//       <ServiceDifference />

//       {/* 05. Final CTA */}
//       <ServiceCTA service={service} />
//     </main>
//   );
// }

