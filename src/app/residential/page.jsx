import { api } from "@/lib/api";
import ResidentialContent from "@/components/residential/ResidentialContent";

export const dynamic = "force-dynamic";

export default async function ResidentialPage() {
  let services = [];
  let loadError = false;

  try {
    const response = await api.getResidentialServices();

    services = Array.isArray(response?.data)
      ? response.data
      : [];
  } catch (error) {
    console.error("Residential services fetch error:", error);
    loadError = true;
  }

  return (
    <ResidentialContent
      services={services}
      loadError={loadError}
    />
  );
}