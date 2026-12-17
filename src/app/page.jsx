
import Hero from "@/components/home/Hero";
import ServicesShowcase from "@/components/home/BrandIntroduction";
import BrandPillars from "@/components/home/BrandPillars";
import CircularImageReveal from "@/components/home/CircularImageReveal";
import ResidentialCommercial from "@/components/home/Residential";

import { api } from "@/lib/api";

// Always fetch the latest homepage settings from the backend.
export const dynamic = "force-dynamic";

const DEFAULT_HOMEPAGE = {
  enabled: true,

  hero: {
    enabled: true,
    slides: [],
    autoplayMs: 7000,
    exploreText: "Explore Services",
  },

  residential: {},

  circularReveal: {
    enabled: true,
  },

  servicesShowcase: {
    enabled: true,
  },

  brandPillars: {
    enabled: true,
    sectionLabel: "",
  },
};

async function getHomepageData() {
  try {
    const response = await api.getHomepage();

    return response?.data?.homepage ||
      response?.data ||
      DEFAULT_HOMEPAGE;
  } catch (error) {
    console.error("Homepage settings could not be loaded:", error);

    return DEFAULT_HOMEPAGE;
  }
}

export default async function Home() {
  const homepage = await getHomepageData();

  if (homepage?.enabled === false) {
    return null;
  }

  return (
    <>
      {homepage?.hero?.enabled !== false && (
        <Hero settings={homepage?.hero || null} />
      )}

{homepage?.residential && (
  <ResidentialCommercial
    settings={homepage.residential}
  />
)}

      {homepage?.circularReveal?.enabled !== false && (
        <CircularImageReveal
          settings={homepage?.circularReveal || null}
        />
      )}

      {/* Services are still fetched by BrandIntroduction's existing data flow. */}
    {homepage?.servicesShowcase?.enabled !== false && (
  <ServicesShowcase
    settings={homepage?.servicesShowcase || {}}
  />
)}

      {/* Actual pillar records continue coming from the Pillars collection. */}
      {homepage?.brandPillars?.enabled !== false && (
        <BrandPillars
          settings={homepage?.brandPillars || null}
        />
      )}
    </>
  );
}



// import Hero from "@/components/home/Hero";
// import BrandIntroduction from "@/components/home/BrandIntroduction";
// import BrandPillars from "@/components/home/BrandPillars";
// import CircularImageReveal from "@/components/home/CircularImageReveal";
// // import ServicesGrid from "@/components/home/ServicesGrid";
// import { getServices } from "@/lib/services";
// import ResidentialCommercial from "@/components/home/Residential";

// export default async function Home() {
//   const services = await getServices();

//   return (
//     <>
//       <Hero />
//       <ResidentialCommercial/>
//       <CircularImageReveal />
//       {/* <ServicesGrid services={services} /> */}
//       <BrandIntroduction />
//       <BrandPillars services={services} />  
//     </>
//   );
// }
