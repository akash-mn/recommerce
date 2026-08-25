import { DeviceCategory } from "@/types/device";

export const categories: DeviceCategory[] = [
  {
    slug: "mobile",
    name: "Mobile",
    icon: "smartphone",
    image: "smartphone",
    description:
      "Get an instant quote for your iPhone, Samsung, OnePlus or any Android smartphone.",
  },
  {
    slug: "laptop",
    name: "Laptop",
    icon: "laptop_mac",
    image: "laptop_mac",
    description:
      "Sell your MacBook, Windows ultrabook or gaming laptop for top market value.",
  },
  {
    slug: "tablet",
    name: "Tablet",
    icon: "tablet_mac",
    image: "tablet_mac",
    description: "iPad, Galaxy Tab or any Android tablet — priced in under a minute.",
  },
  {
    slug: "watch",
    name: "Watch",
    icon: "watch",
    image: "watch",
    description: "Apple Watch and premium smartwatches, valued by generation and condition.",
  },
];

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}
