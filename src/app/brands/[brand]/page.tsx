import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { buildMetadata } from "@/lib/utils/seo";
import { brands, getBrandBySlug } from "@/lib/data/brands";
import { devices } from "@/lib/data/devices";
import { formatINR } from "@/lib/utils/format";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

interface PageProps {
  params: Promise<{ brand: string }>;
}

export function generateStaticParams() {
  return brands.map((b) => ({ brand: b.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { brand } = await params;
  const b = getBrandBySlug(brand);
  if (!b) return buildMetadata({ title: "Brand not found", noIndex: true });
  return buildMetadata({
    title: `Sell Your ${b.name} Devices for Instant Cash`,
    description: `Get an instant valuation for your ${b.name} phone, laptop, tablet or watch. Free doorstep pickup and same-day UPI payment across India.`,
    path: `/brands/${b.slug}`,
  });
}

export default async function BrandPage({ params }: PageProps) {
  const { brand } = await params;
  const b = getBrandBySlug(brand);
  if (!b) notFound();

  const list = devices.filter((d) => d.brand.toLowerCase() === b.name.toLowerCase());

  return (
    <Container as="section" className="py-xl min-h-[60vh]">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Brands", href: "/sell" },
          { name: b.name, href: `/brands/${b.slug}` },
        ]}
      />
      <h1 className="font-headline text-headline-lg text-on-surface mt-md mb-lg">
        Sell your {b.name} devices
      </h1>

      {list.length === 0 ? (
        <p className="font-body text-body-md text-on-surface-variant">
          We don&rsquo;t have {b.name} models listed yet — contact us for a manual quote.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
          {list.map((device) => (
            <Link
              key={device.slug}
              href={`/sell/${device.category}/${device.slug}`}
              className="group bg-surface-container-lowest border border-outline-variant/30 rounded-3xl p-md premium-card-shadow hover:-translate-y-1.5 hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col gap-sm"
            >
              <div className="h-32 flex items-center justify-center">
                <Image
                  src={`/images/devices/${device.image}.svg`}
                  alt={device.name}
                  width={110}
                  height={110}
                  className="h-full w-auto object-contain"
                />
              </div>
              <h2 className="font-headline text-[18px] text-on-surface group-hover:text-primary transition-colors">
                {device.name}
              </h2>
              <p className="font-headline text-primary font-bold text-[22px]">
                {formatINR(device.basePrice)}
              </p>
            </Link>
          ))}
        </div>
      )}
    </Container>
  );
}
