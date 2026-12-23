import { api } from "@/lib/api";

export async function generateMetadata() {
  const seo = await api
    .getAbout()
    .then((res) => res?.data?.seo || {})
    .catch(() => ({}));

  return {
    title: seo.title || "About Property Treat Canada",
    description: seo.description || undefined,
    keywords: seo.keywords?.length ? seo.keywords : undefined,
    openGraph: seo.ogImage ? { images: [seo.ogImage] } : undefined,
  };
}

export default function AboutLayout({ children }) {
  return children;
}


// const API_URL =
//   process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

// const getArray = (value) => (Array.isArray(value) ? value : []);

// const firstValue = (...values) =>
//   values.find((value) => value !== undefined && value !== null) ?? "";

// export const normalizeAbout = (data = {}) => ({
//   ...data,

//   hero: {
//     ...data.hero,
//     highlightedHeading: firstValue(
//       data.hero?.highlightedHeading,
//       data.hero?.highlight
//     ),
//     buttonText: firstValue(
//       data.hero?.buttonText,
//       data.hero?.buttonLabel
//     ),
//     buttonLink: firstValue(
//       data.hero?.buttonLink,
//       data.hero?.buttonHref,
//       "/"
//     ),
//   },

//   story: {
//     ...data.story,
//     highlightedHeading: firstValue(
//       data.story?.highlightedHeading,
//       data.story?.highlight
//     ),
//     paragraphs: getArray(data.story?.paragraphs),
//   },

//   pillarsSection: {
//     ...data.pillarsSection,
//   },

//   pillars: getArray(data.pillars)
//     .filter((item) => item && item.enabled !== false)
//     .sort((a, b) => (a.order || 0) - (b.order || 0)),

//   servicesSection: {
//     ...data.servicesSection,
//     highlightedHeading: firstValue(
//       data.servicesSection?.highlightedHeading,
//       data.servicesSection?.highlight
//     ),
//   },

//   propertySection: {
//     ...data.propertySection,

//     residential: {
//       ...data.propertySection?.residential,
//       buttonText: firstValue(
//         data.propertySection?.residential?.buttonText,
//         data.propertySection?.residential?.buttonLabel
//       ),
//       buttonLink: firstValue(
//         data.propertySection?.residential?.buttonLink,
//         data.propertySection?.residential?.href,
//         "/"
//       ),
//     },

//     commercial: {
//       ...data.propertySection?.commercial,
//       buttonText: firstValue(
//         data.propertySection?.commercial?.buttonText,
//         data.propertySection?.commercial?.buttonLabel
//       ),
//       buttonLink: firstValue(
//         data.propertySection?.commercial?.buttonLink,
//         data.propertySection?.commercial?.href,
//         "/services/commercial-property-solutions"
//       ),
//     },
//   },

//   whySection: {
//     ...data.whySection,
//     highlightedHeading: firstValue(
//       data.whySection?.highlightedHeading,
//       data.whySection?.highlight
//     ),
//     buttonText: firstValue(
//       data.whySection?.buttonText,
//       data.whySection?.buttonLabel
//     ),
//     buttonLink: firstValue(
//       data.whySection?.buttonLink,
//       data.whySection?.buttonHref,
//       "/contact"
//     ),
//   },

//   values: getArray(data.values)
//     .filter((item) => item && item.enabled !== false)
//     .sort((a, b) => (a.order || 0) - (b.order || 0)),

//   cta: {
//     ...data.cta,
//     highlightedHeading: firstValue(
//       data.cta?.highlightedHeading,
//       data.cta?.highlight
//     ),
//   },
// });

// export const getAboutData = async () => {
//   const response = await fetch(`${API_URL}/about`, {
//     method: "GET",
//     cache: "no-store",
//   });

//   const result = await response.json();

//   if (!response.ok || !result.success || !result.data) {
//     throw new Error(result.message || "Unable to load About page.");
//   }

//   return normalizeAbout(result.data);
// };
