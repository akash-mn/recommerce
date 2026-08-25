import Link from "next/link";
import { breadcrumbJsonLd } from "@/lib/utils/seo";
import { siteConfig } from "@/config/site";

export interface Crumb {
  name: string;
  href: string;
}

/** Visible breadcrumb trail + injected BreadcrumbList JSON-LD for rich results. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const jsonLd = breadcrumbJsonLd(
    items.map((item) => ({ name: item.name, url: `${siteConfig.url}${item.href}` }))
  );

  return (
    <nav aria-label="Breadcrumb" className="text-label-sm font-label">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ol className="flex flex-wrap items-center gap-1.5 text-on-surface-variant">
        {items.map((item, i) => (
          <li key={item.href} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === items.length - 1 ? (
              <span className="text-on-surface font-semibold" aria-current="page">
                {item.name}
              </span>
            ) : (
              <Link href={item.href} className="hover:text-primary transition-colors">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
