import provinceCities from "./regions.json";

// Source: modood/Administrative-divisions-of-China (province/city data).
// Municipalities are normalized to a city entry, without a district level.
export const REGION_CITIES: Readonly<Record<string, readonly string[]>> = provinceCities;
export const PROVINCES = Object.keys(REGION_CITIES);

export function getCities(province: string): readonly string[] {
  return REGION_CITIES[province] ?? [];
}

export function isValidLocation(province: string, city: string): boolean {
  return getCities(province).includes(city);
}