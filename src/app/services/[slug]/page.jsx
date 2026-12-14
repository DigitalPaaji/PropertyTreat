
import { notFound } from "next/navigation";

import { serviceDetails } from "@/data/serviceDetails";

import ServiceHero from "@/components/services/ServiceHero";
import ServiceIntro from "@/components/services/ServiceIntro";
import ServiceDifference from "@/components/services/ServiceDifference";
import ServiceCTA from "@/components/services/ServiceCTA";
import ServiceProductGrid from "@/components/services/ServiceProductGrid";

export function generateStaticParams() {
  return serviceDetails.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const service = serviceDetails.find(
    (item) => item.slug === slug
  );

  if (!service) return {};

  return {
    title: `${service.title} | Property Treat Canada`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;

  const service = serviceDetails.find(
    (item) => item.slug === slug
  );

  if (!service) notFound();

  // Prevent passing React icon functions to Client Components
  const safeService = {
    ...service,
    icon: undefined,
  };

  return (
    <main className="overflow-hidden bg-[#F9F8F6] text-[#24211F]">

      {/* 01. HERO */}
      <ServiceHero service={safeService} />

      {/* 02. PRODUCT IMAGE GRID */}
      <ServiceProductGrid service={safeService} />

      {/* 03. INTRODUCTION */}
      <ServiceIntro service={safeService} />

      {/* 04. WHY PROPERTY TREAT */}
      <ServiceDifference />

      {/* 05. FINAL CTA */}
      <ServiceCTA service={safeService} />

    </main>
  );
}
