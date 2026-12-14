
import Hero from "@/components/home/Hero";
import BrandIntroduction from "@/components/home/BrandIntroduction";
import BrandPillars from "@/components/home/BrandPillars";
import CircularImageReveal from "@/components/home/CircularImageReveal";
// import ServicesGrid from "@/components/home/ServicesGrid";
import { getServices } from "@/lib/services";
import ResidentialCommercial from "@/components/home/Residential";

export default async function Home() {
  const services = await getServices();

  return (
    <>
      <Hero />
      <ResidentialCommercial/>
      <CircularImageReveal />
      {/* <ServicesGrid services={services} /> */}
      <BrandIntroduction />
      <BrandPillars services={services} />  
    </>
  );
}
