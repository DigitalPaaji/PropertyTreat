// Data-access layer. Swap these functions for API/DB calls when the admin
// panel is ready — every page and component reads services through here.
import { services } from "../data/services";

export async function getServices() {
  return services.filter((s) => s.status === "published").sort((a, b) => a.order - b.order);
}

export async function getService(slug) {
  const all = await getServices();
  return all.find((s) => s.slug === slug) ?? null;
}

export async function getRelatedServices(service) {
  const all = await getServices();
  return service.related.map((slug) => all.find((s) => s.slug === slug)).filter(Boolean);
}
