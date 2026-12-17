import { api } from "@/lib/api";
import CommercialContent from "@/components/commercial/CommercialContent";

export const dynamic = "force-dynamic";

export default async function CommercialPage() {
  let services = [];
  let loadError = false;

  try {
    const response = await api.getCommercialServices();

    services = Array.isArray(response?.data)
      ? response.data
      : [];
  } catch (error) {
    console.error("Commercial services fetch error:", error);
    loadError = true;
  }

  return (
    <CommercialContent
      services={services}
      loadError={loadError}
    />
  );
}