import {
  getMunicipalitiesByProvince,
  getProvincesByRegion,
} from "@aivangogh/ph-address"

export type LocationOption = {
  value: string
  label: string
}

/** Luzon region PSGC codes (NCR, CAR, I–III, CALABARZON, Bicol, MIMAROPA). */
const LUZON_REGION_CODES = [
  "0100000000",
  "0200000000",
  "0300000000",
  "0400000000",
  "0500000000",
  "1300000000",
  "1400000000",
  "1700000000",
] as const

/** NCR has no province rows in PSGC; cities hang off the region code. */
export const METRO_MANILA_CODE = "1300000000"

export const provinces: LocationOption[] = [
  { value: METRO_MANILA_CODE, label: "Metro Manila" },
  ...LUZON_REGION_CODES.filter((code) => code !== METRO_MANILA_CODE)
    .flatMap((code) => getProvincesByRegion(code))
    .map((province) => ({
      value: province.psgcCode,
      label: province.name,
    })),
].sort((a, b) => a.label.localeCompare(b.label))

export function getCitiesByProvince(provinceCode: string): LocationOption[] {
  return getMunicipalitiesByProvince(provinceCode).map((city) => ({
    value: city.psgcCode,
    label: city.name,
  }))
}
