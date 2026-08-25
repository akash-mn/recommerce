import Link from "next/link";
import Image from "next/image";
import { mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { Icon } from "@/components/ui/Icon";
import MobileNavTrigger from "@/components/layout/MobileNavigation/MobileNavTrigger";

export function Header() {
  return (
    <header className="glass-panel fixed top-0 w-full z-50 border-b border-outline-variant/30 shadow-sm">
      <div className="flex justify-between items-center h-20 px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto">
        <Link
          href="/"
          className="flex items-center gap-sm scale-95 active:scale-90 transition-transform hover:scale-100 duration-300"
          aria-label={`${siteConfig.name} home`}
        >
          <Image
            src="/images/logo.svg"
            alt={`${siteConfig.name} logo`}
            width={40}
            height={40}
            className="h-10 w-10"
            priority
          />
          <span className="font-headline text-[22px] font-bold text-on-surface hidden md:block">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-md" aria-label="Primary">
          {mainNav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-on-surface-variant hover:text-primary hover:-translate-y-0.5 transition-all duration-300 px-2 py-1 rounded-md font-label text-label-md"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-md">
          <button
            type="button"
            className="hidden sm:flex items-center gap-base text-on-surface-variant hover:bg-surface-container-low p-2 rounded-lg transition-colors duration-300 group"
            aria-label={`Change city, currently ${siteConfig.defaultCity}`}
          >
            <Icon name="location_on" className="text-lg group-hover:text-primary transition-colors" />
            <span className="font-label text-label-md group-hover:text-primary transition-colors">
              {siteConfig.defaultCity}
            </span>
            <Icon
              name="expand_more"
              size={16}
              className="group-hover:-translate-y-0.5 transition-transform"
            />
          </button>

          <Link
            href="/account"
            className="hidden sm:inline-flex bg-on-surface text-surface-container-lowest font-label text-label-md px-5 py-2.5 rounded-full hover:bg-primary transition-all duration-300 scale-95 active:scale-90 items-center gap-xs shadow-lg shadow-on-surface/10 hover:shadow-primary/30 hover:-translate-y-0.5"
          >
            <Icon name="person" size={16} />
            Profile
          </Link>

          <MobileNavTrigger />
        </div>
      </div>
    </header>
  );
}
