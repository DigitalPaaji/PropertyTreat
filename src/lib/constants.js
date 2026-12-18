export const LOGO_SRC = "/logo.webp";
export const LOGO_CREAM_SRC = "/logo-cream.webp";

// NOTE: these are crops of the supplied red tower artwork, used as stand-ins.
// Replace with real property photography (same file names) when available.
export const IMAGES = {
  hero1: "/images/hero-1.jpg",
  hero2: "/images/hero-2.jpg",
  intro: "/images/intro.jpg",
  circle: "https://images.unsplash.com/photo-1634051808431-dda4b7450b72?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  protect: "/images/protect.jpg",
  secure: "/images/secure.jpg",
  style: "/images/style.jpg",
  automate: "/images/automate.jpg",
};

export const HERO_SLIDES = [
  {
    image: "hero1",
    lines: ["Your Property.", "Our Expertise."],
    text: "From smart security and property protection to custom interiors, lighting and automation — we bring everything your property needs together.",
    stats: [["11.", "Service divisions under one trusted partner"], ["2.", "Property types: residential & commercial"]],
  },
  {
    image: "hero2",
    lines: ["Protect. Secure.", "Style. Automate."],
    text: "Smart property solutions for residential and commercial spaces — one partner, multiple solutions, endless possibilities.",
    stats: [["4.", "Pillars: protect, secure, style, automate"], ["1.", "Partner for every property need"]],
  },
];

export const PILLARS = [
  { n: "01", title: "PROTECT", img: "protect", text: "Window films, glass protection, countertop PPF and surface protection.", href: "/services/window-films" },
  { n: "02", title: "SECURE", img: "secure", text: "CCTV cameras, smart locks, access control, sensors and alarm systems.", href: "/services/smart-security" },
  { n: "03", title: "STYLE", img: "style", text: "Interior wraps, blinds, signs, decals and custom finishes.", href: "/services/wraps" },
  { n: "04", title: "AUTOMATE", img: "automate", text: "Smart lighting, audio, home automation, networking and connected devices.", href: "/services/smart-home" },
];
