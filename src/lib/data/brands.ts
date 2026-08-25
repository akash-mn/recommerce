import { Brand } from "@/types/device";

export const brands: Brand[] = [
  { name: "Apple", slug: "apple", logo: "apple" },
  { name: "Samsung", slug: "samsung", logo: "samsung" },
  { name: "OnePlus", slug: "oneplus", logo: "oneplus" },
  { name: "Google", slug: "google", logo: "google" },
  { name: "Xiaomi", slug: "xiaomi", logo: "xiaomi" },
  { name: "Dell", slug: "dell", logo: "dell" },
  { name: "HP", slug: "hp", logo: "hp" },
  { name: "Lenovo", slug: "lenovo", logo: "lenovo" },
  { name: "Asus", slug: "asus", logo: "asus" },
  { name: "Sony", slug: "sony", logo: "sony" },
];

export function getBrandBySlug(slug: string) {
  return brands.find((b) => b.slug === slug);
}
