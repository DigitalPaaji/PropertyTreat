// Central business details. Replace every "[... placeholder]" with real info.
export const site = {
  name: "Property Treat Canada",
  tagline: "Smart Property Solutions",
  statement: "Protect • Secure • Style • Automate",
  promise: "One Partner. Multiple Solutions. Better Properties.",
  description:
    "Property Treat Canada brings smart security, window films, surface protection, wraps, signage, blinds, lighting, audio, smart home and property care together under one roof.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  contact: {
    phone: "[Phone number placeholder]",
    email: "[Email address placeholder]",
    address: "[Business address placeholder]",
    hours: "[Business hours placeholder]",
    // Fill these in to turn the details into real links.
    phoneHref: "",
    emailHref: "",
  },
  // Leave url empty until the real account exists; empty entries render as inactive placeholders.
  socials: [
    { id: "facebook", label: "Facebook", url: "" },
    { id: "instagram", label: "Instagram", url: "" },
    { id: "linkedin", label: "LinkedIn", url: "" },
    { id: "youtube", label: "YouTube", url: "" },
  ],
};
