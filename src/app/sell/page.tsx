import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { buildMetadata } from "@/lib/utils/seo";
import { categories } from "@/lib/data/categories";
import { getTrendingDevices } from "@/lib/data/devices";
import { formatINR } from "@/lib/utils/format";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = buildMetadata({
  title: "Sell Your Old Devices for Instant Cash",
  description:
    "Sell your used phone, laptop, tablet or smartwatch online. Get an instant valuation, free doorstep pickup across India, and same-day UPI payment.",
  path: "/sell",
});

export default function SellIndexPage() {
  const popular = getTrendingDevices(6);

  return (
    <Container as="section" className="py-xl min-h-[60vh]">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Sell", href: "/sell" }]} />

      <div className="mt-md mb-xl max-w-[42rem]">
        <h1 className="font-headline text-headline-lg text-on-surface mb-xs">
          Sell your old devices for instant cash
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant leading-relaxed">
          Choose a category to get a real-time, market-backed quote for your phone, laptop,
          tablet or watch — with free doorstep pickup and same-day UPI payment anywhere we
          operate in India.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md mb-2xl">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/sell/${cat.slug}`}
            className="group bg-surface-container-lowest border border-outline-variant/40 rounded-3xl p-md flex flex-col items-center text-center gap-sm hover:-translate-y-2 hover:shadow-xl hover:border-primary/30 transition-all duration-300 premium-card-shadow"
          >
            <Image
              src={`/images/devices/${cat.image}.svg`}
              alt={`${cat.name} illustration`}
              width={100}
              height={100}
              className="w-24 h-24 object-contain group-hover:scale-110 transition-transform"
            />
            <h2 className="font-headline text-headline-sm text-on-surface">{cat.name}</h2>
            <p className="font-body text-body-md text-on-surface-variant">{cat.description}</p>
            <span className="inline-flex items-center gap-1 text-primary font-label text-label-md font-semibold mt-xs">
              Get a quote <Icon name="arrow_forward" size={16} />
            </span>
          </Link>
        ))}
      </div>

      <h2 className="font-headline text-headline-sm text-on-surface mb-md">
        Popular devices right now
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-sm">
        {popular.map((d) => (
          <Link
            key={d.slug}
            href={`/sell/${d.category}/${d.slug}`}
            className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-sm text-center hover:border-primary/30 hover:-translate-y-1 transition-all"
          >
            <Image
              src={`/images/devices/${d.image}.svg`}
              alt={d.name}
              width={64}
              height={64}
              className="w-16 h-16 object-contain mx-auto"
            />
            <p className="font-label text-label-sm text-on-surface mt-2 truncate">{d.name}</p>
            <p className="font-headline text-primary font-bold text-[15px]">
              {formatINR(d.basePrice)}
            </p>
          </Link>
        ))}
      </div>
    </Container>
  );
}
