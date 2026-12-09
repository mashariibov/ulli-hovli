export const SITE = {
  name: "Ulli Hovli — Turkmen Fortress",
  short: "Ulli Hovli",
  tagline: "Not just a museum. Experience Turkmen heritage.",
  address: "Urgench District, Khorezm Region, Uzbekistan",
  phone: "+998 94 235 42 60",
  email: "info@travelkhorezmkhivasarvar@gmail.com",
  instagram: "https://www.instagram.com/ullihovli/",
  instagramOfficial: "https://www.instagram.com/ullihovliofficial/",
  telegram: "https://t.me/ullihovli",
};

export const NAV = [
  { to: "/about", label: "About" },
  { to: "/fortress", label: "Fortress & Museum" },
  { to: "/experiences", label: "Experiences" },
  { to: "/food", label: "Food" },
  { to: "/accommodation", label: "Stay" },
  { to: "/transport", label: "Transport" },
  { to: "/gallery", label: "Gallery" },
  { to: "/location", label: "Location" },
] as const;

export const FOOTER_NAV = [
  { to: "/reviews", label: "Reviews" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Booking Terms" },
] as const;

export function pageHead(title: string, description: string, image?: string) {
  const t = `${title} | Ulli Hovli — Turkmen Fortress near Khiva`;
  return {
    meta: [
      { title: t },
      { name: "description", content: description },
      { property: "og:title", content: t },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image?.startsWith('https://') ? [{property:'og:image',content:image},{name:'twitter:image',content:image}] : []),
    ],
  };
}
