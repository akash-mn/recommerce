import Link from "next/link";
import { brands } from "@/lib/data/brands";
import { Container } from "@/components/layout/Container";

export function Brands() {
  return (
    <Container as="section" className="py-lg reveal">
      <p className="text-center font-label text-label-sm text-on-surface-variant uppercase tracking-widest mb-md">
        We buy devices from every major brand
      </p>
      <div className="flex gap-sm overflow-x-auto hide-scrollbar justify-start md:justify-center flex-wrap">
        {brands.map((brand) => (
          <Link
            key={brand.slug}
            href={`/brands/${brand.slug}`}
            className="px-5 py-2.5 rounded-full border border-outline-variant/40 font-label text-label-md text-on-surface-variant hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-colors whitespace-nowrap"
          >
            {brand.name}
          </Link>
        ))}
      </div>
    </Container>
  );
}
