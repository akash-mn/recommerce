import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { buildMetadata } from "@/lib/utils/seo";
import { categories, getCategoryBySlug } from "@/lib/data/categories";
import { getDevicesByCategory } from "@/lib/data/devices";
import { formatINR } from "@/lib/utils/format";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Rating } from "@/components/ui/Rating";
import { Icon } from "@/components/ui/Icon";

interface PageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) return buildMetadata({ title: "Category not found", noIndex: true });

  return buildMetadata({
    title: `Sell Your Old ${cat.name} for Instant Cash`,
    description: `${cat.description} Get a free instant quote, doorstep pickup, and same-day UPI payment across India.`,
    path: `/sell/${cat.slug}`,
  });
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) notFound();

  const list = getDevicesByCategory(category);

  return (
    <Container as="section" className="py-xl min-h-[60vh]">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Sell", href: "/sell" },
          { name: cat.name, href: `/sell/${cat.slug}` },
        ]}
      />

      <div className="mt-md mb-xl max-w-[42rem]">
        <h1 className="font-headline text-headline-lg text-on-surface mb-xs">
          Sell your old {cat.name} for instant cash
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant leading-relaxed">
          {cat.description} Select your exact model below to see a live valuation.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
        {list.map((device) => (
          <Link
            key={device.slug}
            href={`/sell/${cat.slug}/${device.slug}`}
            className="group bg-surface-container-lowest border border-outline-variant/30 rounded-3xl p-md premium-card-shadow hover:-translate-y-1.5 hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col gap-sm"
          >
            <div className="flex justify-between items-start">
              <span className="bg-surface-container px-3 py-1.5 rounded-lg font-label text-label-sm font-semibold">
                {device.brand}
              </span>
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
            <p className="font-label text-label-sm text-tertiary">Get up to</p>
            <p className="font-headline text-primary font-bold text-[24px]">
              {formatINR(device.basePrice)}
            </p>
            <span className="mt-xs inline-flex items-center gap-1 text-primary font-label text-label-md font-semibold">
              Get exact quote <Icon name="arrow_forward" size={16} />
            </span>
          </Link>
        ))}
      </div>
    </Container>
  );
}
