import Image from "next/image";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Script from "next/script";
import { buildMetadata, productJsonLd } from "@/lib/utils/seo";
import { devices, getDeviceBySlug } from "@/lib/data/devices";
import { getCategoryBySlug } from "@/lib/data/categories";
import { formatINR } from "@/lib/utils/format";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Rating } from "@/components/ui/Rating";
import { Icon } from "@/components/ui/Icon";
import { QuoteCalculator } from "@/components/ecommerce/QuoteCalculator";

interface PageProps {
  params: Promise<{ category: string; slug: string }>;
}

export function generateStaticParams() {
  return devices.map((d) => ({ category: d.category, slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const device = getDeviceBySlug(slug);
  if (!device) return buildMetadata({ title: "Device not found", noIndex: true });

  return buildMetadata({
    title: `Sell ${device.name} — Get up to ${formatINR(device.basePrice)}`,
    description: `Sell your ${device.name} for instant cash. Get up to ${formatINR(
      device.basePrice
    )}, free doorstep pickup, and same-day UPI payment. 100% safe and certified data erasure.`,
    path: `/sell/${device.category}/${device.slug}`,
  });
}

export default async function DeviceQuotePage({ params }: PageProps) {
  const { category, slug } = await params;
  const device = getDeviceBySlug(slug);
  const cat = getCategoryBySlug(category);
  if (!device || !cat || device.category !== category) notFound();

  const jsonLd = productJsonLd({
    name: device.name,
    description: `Sell your ${device.name} for instant cash with free doorstep pickup.`,
    image: `${siteConfig.url}/images/devices/${device.image}.svg`,
    price: device.basePrice,
    url: `${siteConfig.url}/sell/${device.category}/${device.slug}`,
    brand: device.brand,
  });

  return (
    <Container as="section" className="py-xl min-h-[60vh]">
      <Script
        id="product-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Sell", href: "/sell" },
          { name: cat.name, href: `/sell/${cat.slug}` },
          { name: device.name, href: `/sell/${cat.slug}/${device.slug}` },
        ]}
      />

      <div className="grid lg:grid-cols-2 gap-2xl mt-md">
        <div>
          <div className="flex items-center gap-sm mb-sm">
            <span className="bg-surface-container px-3 py-1.5 rounded-lg font-label text-label-sm font-semibold">
              {device.brand}
            </span>
            <Rating value={device.rating} count={device.reviewCount} />
          </div>
          <h1 className="font-headline text-headline-lg text-on-surface mb-sm">
            Sell {device.name}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant leading-relaxed mb-lg">
            Answer two quick questions to get an instant, locked-in cash quote for your{" "}
            {device.name}. We&rsquo;ll pick it up for free and pay you on the spot.
          </p>

          <div className="bg-surface-container-lowest rounded-3xl border border-outline-variant/30 p-lg mb-lg flex items-center justify-center premium-card-shadow">
            <Image
              src={`/images/devices/${device.image}.svg`}
              alt={`${device.name} illustration`}
              width={260}
              height={260}
              className="w-56 h-56 object-contain drop-shadow-xl"
              priority
            />
          </div>

          <h2 className="font-headline text-headline-sm text-on-surface mb-sm">Key specs</h2>
          <ul className="grid grid-cols-2 gap-sm">
            {device.specs.map((spec) => (
              <li
                key={spec}
                className="flex items-center gap-2 font-body text-body-md text-on-surface-variant"
              >
                <Icon name="check_circle" size={18} filled className="text-tertiary" />
                {spec}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <QuoteCalculator device={device} />
        </div>
      </div>
    </Container>
  );
}
