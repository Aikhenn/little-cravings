import { provinces, getCitiesByProvince } from "@/constants";

export function composeAddress(parts: {
  province?: string;
  city?: string;
  barangay?: string;
  street?: string;
}) {
    const provinceName = provinces.find((p) => p.value === parts.province)?.label || "";
    const cityName = parts.province
        ? (getCitiesByProvince(parts.province).find((c) => c.value === parts.city)?.label ?? "")
        : "";

    return [parts.street, parts.barangay, cityName, provinceName]
        .map((part) => part?.trim())
        .filter(Boolean)
        .join(", ");
   
}