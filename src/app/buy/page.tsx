import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { buildMetadata } from "@/lib/utils/seo";
import { devices } from "@/lib/data/devices";
import { formatINR } from "@/lib/utils/format";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Rating } from "@/components/ui/Rating";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = buildMetadata({
  title: "Buy Certified Refurbished Phones, Laptops & Tablets",
  description:
    "Shop certified, quality-checked refurbished phones, laptops, tablets and watches at up to 40% off — every device backed by our data-wipe guarantee and warranty.",
  path: "/buy",
});

export default function BuyPage() {
  return (
    <Container as="section" className="py-xl min-h-[60vh]">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Buy Devices", href: "/buy" }]} />

      <div className="mt-md mb-xl max-w-[42rem]">
        <h1 className="font-headline text-headline-lg text-on-surface mb-xs">
          Buy certified refurbished devices
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant leading-relaxed">
          Every device we resell passed a 40-point quality check and certified data erasure —
          backed by a 6-month warranty.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
        {devices.map((device) => (
          <Link
            key={device.slug}
            href={`/sell/${device.category}/${device.slug}`}
            className="group bg-surface-container-lowest border border-outline-variant/30 rounded-3xl p-md premium-card-shadow hover:-translate-y-1.5 hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col gap-sm"
          >
            <div className="flex justify-between items-start">
              <Badge variant="tertiary">Certified</Badge>
              <Rating value={device.rating} />
            </div>
            <div className="h-36 flex items-center justify-center">
              <Image
                src={`/images/devices/${device.image}.svg`}
                alt={`${device.name} illustration`}
                width={130}
                height={130}
                className="h-full w-auto object-contain group-hover:scale-105 transition-transform"
              />
            </div>
            <h2 className="font-headline text-[18px] text-on-surface group-hover:text-primary transition-colors">
              {device.name}
            </h2>
            <p className="font-headline text-primary font-bold text-[22px]">
              {formatINR(Math.round(device.basePrice * 1.18))}
            </p>
          </Link>
        ))}
      </div>
    </Container>
  );
}
