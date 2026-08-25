import { devices } from "@/lib/data/devices";
import { DeviceFilters, PaginatedResult } from "@/types/common";
import { Device, DeviceCondition } from "@/types/device";

/**
 * Service-abstraction layer over the mock data source. Swap the internals
 * of these functions for real DB/API calls (Prisma, REST, etc.) without
 * touching any component or page that calls them.
 */

export function getAllDevices(): Device[] {
  return devices;
}

export function getDevice(slug: string): Device | undefined {
  return devices.find((d) => d.slug === slug);
}

export function listDevices(
  filters: DeviceFilters = {},
  page = 1,
  pageSize = 12
): PaginatedResult<Device> {
  let results = [...devices];

  if (filters.category) {
    results = results.filter((d) => d.category === filters.category);
  }
  if (filters.brand) {
    results = results.filter(
      (d) => d.brand.toLowerCase() === filters.brand!.toLowerCase()
    );
  }
  if (filters.query) {
    const q = filters.query.toLowerCase();
    results = results.filter(
      (d) => d.name.toLowerCase().includes(q) || d.brand.toLowerCase().includes(q)
    );
  }
  if (typeof filters.minPrice === "number") {
    results = results.filter((d) => d.basePrice >= filters.minPrice!);
  }
  if (typeof filters.maxPrice === "number") {
    results = results.filter((d) => d.basePrice <= filters.maxPrice!);
  }

  switch (filters.sort) {
    case "price-asc":
      results.sort((a, b) => a.basePrice - b.basePrice);
      break;
    case "price-desc":
      results.sort((a, b) => b.basePrice - a.basePrice);
      break;
    case "newest":
      results.reverse();
      break;
    default:
      break;
  }

  const total = results.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize;
  const items = results.slice(start, start + pageSize);

  return { items, total, page, pageSize, totalPages };
}

/** Compute a sell-side quote for a device given storage/condition. */
export function calculateQuote(
  device: Device,
  storage: string,
  condition: DeviceCondition
) {
  const variant = device.variants.find((v) => v.storage === storage) ?? device.variants[0];
  const multiplier = device.conditionMultipliers[condition];
  const base = device.basePrice;
  // Blend the card's headline "up to" price with the variant's original
  // price so higher-storage variants quote higher than base ones.
  const variantFactor = variant.priceNew / device.variants[0].priceNew;
  const estimate = Math.round((base * variantFactor * multiplier) / 100) * 100;
  return { estimate, variant, multiplier };
}
