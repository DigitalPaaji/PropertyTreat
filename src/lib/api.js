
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
  // getServices: () => apiRequest("/services"),

getServices: (filters = {}) => {
  const params = new URLSearchParams();

  if (filters.residential !== undefined) {
    params.set("residential", String(filters.residential));
  }

  if (filters.commercial !== undefined) {
    params.set("commercial", String(filters.commercial));
  }
 
  const query = params.toString();

  return apiRequest(`/services${query ? `?${query}` : ""}`);
},

getResidentialServices: () =>
  apiRequest("/services?residential=true"),

getCommercialServices: () =>
  apiRequest("/services?commercial=true"),

  getService: (slug) =>
    apiRequest(`/services/${encodeURIComponent(slug)}`),

  // Pillars
  getPillars: () => apiRequest("/pillars"),
// Contact page
getContact: () => apiRequest("/contact"),

submitEnquiry: (data) =>
  apiRequest("/contact/enquiries", {
    method: "POST",
    body: JSON.stringify(data),
  }),
  // About page
getAbout: () => apiRequest("/about"),

getAdminAbout: () => apiRequest("/about/admin"),

updateAbout: (data) =>
  apiRequest("/about/admin", {
    method: "PUT",
    body: JSON.stringify(data),
  }),

  
  // Footer settings
  getFooter: () => apiRequest("/footer"),

  // Other website data
  getTestimonials: () => apiRequest("/testimonials"),
  getSiteSettings: () => apiRequest("/site-settings"),

  // Homepage settings
  getHomepage: () => apiRequest("/homepage"),
  getAdminHomepage: () => apiRequest("/homepage/admin"),
  updateHomepage: (data) =>
    apiRequest("/homepage/admin", {
      method: "PUT",
      body: JSON.stringify(data),
    }),

};







export default API_URL;
