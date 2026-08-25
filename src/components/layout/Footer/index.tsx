import Link from "next/link";
import Image from "next/image";
import { footerNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { localHubs } from "@/config/theme";
import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/layout/Container";

export function Footer() {
  return (
    <footer className="bg-surface-container-lowest relative w-full border-t border-outline-variant/40 pt-xl">
      <Container className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-xl py-xl">
        <div className="col-span-2 lg:col-span-2 flex flex-col gap-md">
          <Link href="/" className="flex items-center gap-xs w-max">
            <Image
              src="/images/logo.svg"
              alt={`${siteConfig.name} logo`}
              width={32}
              height={32}
              className="h-8 w-8 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            />
            <span className="font-headline text-headline-md font-bold text-on-surface">
              {siteConfig.name}
            </span>
          </Link>
          <p className="font-body text-body-md text-on-surface-variant max-w-[24rem] leading-relaxed">
            {siteConfig.description}
          </p>
        </div>

        <FooterCol title="Services" links={footerNav.services} />
        <FooterCol title="Company" links={footerNav.company} />

        <div className="flex flex-col gap-4 col-span-2 md:col-span-4 lg:col-span-2 mt-sm lg:mt-0">
          <h4 className="font-label text-[16px] text-on-surface mb-2 font-bold tracking-wide">
            Local Hubs
          </h4>
          <div className="flex flex-wrap gap-3">
            {localHubs.slice(0, 4).map((city) => (
              <Link
                key={city}
                href={`/sell?city=${encodeURIComponent(city)}`}
                className="bg-surface-container border border-outline-variant/50 px-4 py-2 rounded-xl text-on-surface-variant hover:bg-primary hover:text-on-primary hover:-translate-y-1 hover:shadow-md transition-all duration-300 font-label text-label-sm font-medium"
              >
                {city}
              </Link>
            ))}
          </div>
        </div>
      </Container>

      <div className="border-t border-outline-variant/30 py-8 px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-body text-body-md text-on-surface-variant text-sm">
          © {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
        </p>
        <div className="flex items-center gap-2 text-on-surface-variant text-sm">
          <Icon name="verified_user" className="text-primary text-sm" size={16} />
          Secure &amp; Certified Data Erasure
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div className="flex flex-col gap-4">
      <h4 className="font-label text-[16px] text-on-surface mb-2 font-bold tracking-wide">
        {title}
      </h4>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-on-surface-variant hover:text-primary hover:translate-x-1 transition-transform w-max font-body text-body-md"
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}
