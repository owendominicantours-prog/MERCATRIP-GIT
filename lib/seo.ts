export const SAME_AS_URLS = [
  "https://www.facebook.com/mercatrip",
  "https://www.instagram.com/mercatrip",
  "https://www.tiktok.com/@mercatrip"
];

const cleanEnv = (value: string | undefined) => value?.trim().replace(/\/+$/, "");

export const FUNJET_NAME = cleanEnv(process.env.NEXT_PUBLIC_BRAND_NAME) || "Mercatrip";
export const FUNJET_URL = cleanEnv(process.env.NEXT_PUBLIC_SITE_URL) || "https://funjet.tours";
export const FUNJET_LOGO = `${FUNJET_URL}/logo.png`;
export const FUNJET_PHONE = cleanEnv(process.env.NEXT_PUBLIC_BRAND_PHONE) || "+1 (829) 475-6298";
export const FUNJET_PHONE_MACHINE = cleanEnv(process.env.NEXT_PUBLIC_BRAND_PHONE_MACHINE) || FUNJET_PHONE.replace(/\D/g, "");
export const FUNJET_WHATSAPP_NUMBER = FUNJET_PHONE_MACHINE;
export const FUNJET_WHATSAPP_LINK = `https://wa.me/${FUNJET_WHATSAPP_NUMBER}`;
export const FUNJET_EMAIL = cleanEnv(process.env.NEXT_PUBLIC_BRAND_EMAIL) || "info@funjet.tours";

export const ECUADOR_SUPPORT_EMAIL = "soporte.ec@funjet.tours";
export const ECUADOR_SUPPORT_PHONE = "+593-9-876-54321";

export const FUNJET_LOCALBUSINESS = {
  "@type": "LocalBusiness",
  name: FUNJET_NAME,
  url: FUNJET_URL,
  telephone: FUNJET_PHONE,
  email: FUNJET_EMAIL,
  image: FUNJET_LOGO,
  logo: FUNJET_LOGO,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Customer Service",
    email: FUNJET_EMAIL,
    telephone: FUNJET_PHONE,
    availableLanguage: ["es", "en"]
  },
  sameAs: SAME_AS_URLS,
  address: {
    "@type": "PostalAddress",
    addressCountry: "DO"
  }
} as const;

export const getPriceValidUntil = () => {
  const now = new Date();
  const future = new Date(now);
  future.setMonth(future.getMonth() + 6);
  return future.toISOString().split("T")[0];
};

export const buildGoogleMapsUrl = (place: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
