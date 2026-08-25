import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { buildMetadata } from "@/lib/utils/seo";
import { searchDevices } from "@/lib/data/devices";
import { formatINR } from "@/lib/utils/format";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Icon } from "@/components/ui/Icon";

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { q } = await searchParams;
  return buildMetadata({
    title: q ? `Search results for "${q}"` : "Search",
    noIndex: true, // search result pages shouldn't compete with canonical device pages
    path: "/search",
  });
}

export default async function SearchPage({ searchParams }: PageProps) {
  const { q = "" } = await searchParams;
  const results = searchDevices(q);

  return (
    <Container as="section" className="py-xl min-h-[60vh]">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Search", href: "/search" }]} />

      <h1 className="font-headline text-headline-lg text-on-surface mt-md mb-xs">
        {q ? `Results for "${q}"` : "Search for your device"}
      </h1>
      <p className="font-body text-body-md text-on-surface-variant mb-lg">
        {results.length} device{results.length === 1 ? "" : "s"} found
      </p>

      {results.length === 0 ? (
        <div className="flex flex-col items-center text-center gap-sm py-2xl">
          <Icon name="search_off" size={36} className="text-outline" />
          <p className="font-body text-body-md text-on-surface-variant">
            No matches. Try browsing by{" "}
            <Link href="/sell" className="text-primary underline">
              category
            </Link>{" "}
            instead.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
          {results.map((device) => (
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
