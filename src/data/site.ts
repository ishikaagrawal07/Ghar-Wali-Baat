// Single source of truth for brand + contact details.
// Fields set to `null` are not yet confirmed — the UI hides or softens them until they are filled in.

export const site = {
  name: "Gharwali बात",
  domain: "Gharwalibaat.com",
  url: "https://gharwalibaat.com",
  tagline: "जहाँ स्वाद मिले घर जैसा",
  taglineLatin: "Jahan Swad Mile Ghar Jaisa",
  description:
    "Gharwali बात brings the authentic taste of Indian homes to your doorstep — homemade namkeen, traditional snacks, achaar and chutneys, prepared with care and packed with love.",
  fssai: "21426170003238",

  // TODO: fill in once confirmed by the business.
  contact: {
    whatsapp: null as string | null, // digits only, with country code, e.g. "919800000000"
    email: null as string | null,
    phone: null as string | null,
  },
  social: {
    instagram: null as string | null, // full profile URL
    facebook: null as string | null,
  },
} as const;

export const announcements = [
  "New · Ghar Ka Achaar & Ghar Ki Chutney",
  "Bringing Ghar Ka Swaad To Your Doorstep",
  "Freshly Prepared · Carefully Packed · Delivered With Love",
  "Traditional recipes from Indian home kitchens",
];

export function whatsappLink(message = "Hi Gharwali बात!") {
  if (!site.contact.whatsapp) return null;
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
