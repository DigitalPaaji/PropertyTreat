
const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

async function apiRequest(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      ...(options.body instanceof FormData
        ? {}
        : { "Content-Type": "application/json" }),
      ...options.headers,
    },
    cache: "no-store",
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok || result.success === false) {
    throw new Error(
      result.message || `API request failed (${response.status})`
    );
  }

  return result;
}

export const api = {
  // Services
  getServices: () => apiRequest("/services"),
  getService: (slug) =>
    apiRequest(`/services/${encodeURIComponent(slug)}`),

  // Pillars
  getPillars: () => apiRequest("/pillars"),

  // Footer settings
  getFooter: () => apiRequest("/footer"),

  // Other website data
  getTestimonials: () => apiRequest("/testimonials"),
  getSiteSettings: () => apiRequest("/site-settings"),
};

export default API_URL;
