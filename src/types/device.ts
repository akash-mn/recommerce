export type DeviceCategorySlug = "mobile" | "laptop" | "tablet" | "watch";

export interface DeviceCategory {
  slug: DeviceCategorySlug;
  name: string;
  icon: string;
  image: string;
  description: string;
}

export type DeviceCondition = "flawless" | "good" | "fair" | "damaged";

export interface DeviceVariant {
  storage: string;
  priceNew: number;
}

export interface Device {
  slug: string;
  name: string;
  brand: string;
  category: DeviceCategorySlug;
  image: string;
  trending: boolean;
  basePrice: number; // "Get up to" price shown on cards, best condition/top storage
  variants: DeviceVariant[];
  conditionMultipliers: Record<DeviceCondition, number>;
  rating: number;
  reviewCount: number;
  specs: string[];
}

export interface Brand {
  name: string;
  slug: string;
  logo: string;
}
