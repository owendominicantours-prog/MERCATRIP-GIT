export const USE_PUBLIC_STATIC_CATALOG =
  process.env.MERCATRIP_PUBLIC_STATIC_CATALOG === "true" || !process.env.DATABASE_URL;
