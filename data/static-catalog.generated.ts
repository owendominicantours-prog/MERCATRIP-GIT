import type { StaticCountry, StaticDestination, StaticHotel, StaticTour } from "./staticCatalog";

// This file is overwritten by scripts/export-static-catalog.cjs when a live catalog is exported.
// Keep the empty arrays so the public site can run in static mode before the real export exists.
export const GENERATED_STATIC_COUNTRIES = [] satisfies StaticCountry[];
export const GENERATED_STATIC_DESTINATIONS = [] satisfies StaticDestination[];
export const GENERATED_STATIC_HOTELS = [] satisfies StaticHotel[];
export const GENERATED_STATIC_TOURS = [] satisfies StaticTour[];
