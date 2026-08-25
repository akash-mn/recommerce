import Link from "next/link";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { categoryNav } from "@/config/navigation";
import { formatINR } from "@/lib/utils/format";
import { getDeviceBySlug } from "@/lib/data/devices";

export function Hero() {
  const featured = getDeviceBySlug("apple-iphone-15-pro")!;

  return (
    <section className="relative pt-md pb-xl px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto grid lg:grid-cols-2 gap-2xl items-start min-h-[calc(100svh-5rem)] overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full -z-10 pointer-events-none translate-x-1/3 -translate-y-1/4"
      />

      <div className="flex flex-col gap-md z-10 reveal">
        <div className="inline-flex items-center gap-2 bg-surface-container-lowest text-primary px-4 py-2 rounded-full w-max border border-primary/20 shadow-sm glass-panel animate-pulse-slow">
          <Icon name="verified" size={16} filled className="text-primary" />
          <span className="font-label text-label-sm font-semibold tracking-wide uppercase text-primary">
            100% Safe &amp; Data-Wiped
          </span>
        </div>

        <h1 className="font-headline text-[32px] md:text-headline-xl leading-[1.2] md:leading-[1.1] tracking-[-0.01em] md:tracking-[-0.03em] font-bold text-on-surface text-balance">
          Sell Old Phone, Tablet &amp; Laptop Gadgets for{" "}
          <span className="text-primary relative inline-block">
            Instant Cash
            <svg
              className="absolute -bottom-2 left-0 w-full h-3 text-primary/30"
              preserveAspectRatio="none"
              viewBox="0 0 100 10"
              aria-hidden="true"
            >
              <path d="M0 5 Q 50 10 100 5" fill="transparent" stroke="currentColor" strokeWidth="4" />
            </svg>
          </span>{" "}
          at Your Doorstep
        </h1>

        <p className="font-body text-body-lg text-on-surface-variant max-w-[36rem] leading-[1.5]">
          Get accurate valuation in 60 seconds • Free doorstep pickup • On-the-spot UPI
          transfer. Premium trust for your high-value devices.
        </p>

        <form action="/search" className="relative w-full max-w-[32rem] mt-0 group" role="search">
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
            <Icon name="search" className="text-tertiary group-focus-within:text-primary transition-colors duration-300" />
          </div>
          <label htmlFor="hero-search" className="sr-only">
            Search for your device
          </label>
          <input
            id="hero-search"
            name="q"
            type="search"
            className="block w-full pl-14 pr-4 py-4 bg-surface-container-lowest border border-outline-variant/50 rounded-2xl font-body text-body-md text-on-surface placeholder-tertiary focus:outline-none input-focus transition-all duration-300 premium-shadow hover:shadow-lg"
            placeholder="Search iPhone 15 Pro, MacBook Air M2..."
          />
          <div className="absolute inset-y-0 right-3 flex items-center">
            <button
              type="submit"
              className="bg-primary text-on-primary p-3 rounded-xl hover:bg-primary-container hover:-translate-y-0.5 hover:scale-105 transition-all duration-300 shadow-lg shadow-primary/20"
              aria-label="Search"
            >
              <Icon name="arrow_forward" />
            </button>
          </div>
        </form>

        <div className="flex flex-wrap gap-sm mt-0">
          {categoryNav.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="flex items-center gap-xs bg-surface-container-lowest border border-outline-variant/40 px-5 py-3 rounded-full hover:border-primary hover:text-primary hover:shadow-md hover:-translate-y-1 transition-all duration-300 soft-shadow font-label text-label-md group"
            >
              <Icon
                name={c.icon!}
                className="text-lg text-on-surface-variant group-hover:text-primary transition-colors"
              />
              {c.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="relative z-10 flex justify-center lg:justify-end reveal delay-200">
        <div className="bg-surface-container-lowest/80 backdrop-blur-xl border border-white/60 rounded-3xl p-5 md:p-6 w-full max-w-[460px] premium-shadow hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 transition-all duration-500 flex flex-col gap-4 relative overflow-hidden group">
          <div
            aria-hidden="true"
            className="absolute -top-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl -z-10 transition-transform group-hover:scale-150 group-hover:bg-primary/20 duration-700"
          />
          <div className="flex justify-between items-start">
            <div>
              <span className="inline-block bg-primary/10 text-primary px-2 py-1 rounded font-label text-[10px] uppercase tracking-widest font-bold mb-2">
                Top Value
              </span>
              <h2 className="font-headline text-headline-md text-on-surface">{featured.name}</h2>
              <p className="font-body text-body-md text-on-surface-variant mt-1">
                {featured.variants[featured.variants.length - 1].storage} • Flawless Condition
              </p>
            </div>
            <div className="bg-surface-container p-3 rounded-2xl shadow-sm border border-white group-hover:bg-primary/5 transition-colors duration-300">
              <Icon name="smartphone" className="text-primary text-xl" />
            </div>
          </div>

          <div className="mt-1 relative py-4 md:py-5">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-transparent to-primary/5 rounded-2xl -z-10"
            />
            <Image
              src={`/images/devices/${featured.image}.svg`}
              alt={`${featured.name} illustration`}
              width={220}
              height={220}
              className="w-full h-40 md:h-44 object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700 ease-out mx-auto"
              priority
            />
          </div>

          <div className="bg-surface-container-lowest rounded-2xl p-4 md:p-5 border border-outline-variant/30 flex justify-between items-center mt-1 premium-card-shadow group-hover:border-primary/30 transition-colors duration-300">
            <div>
              <span className="font-label text-label-sm text-tertiary block mb-1">
                Estimated Value
              </span>
              <p className="font-headline text-[32px] text-primary font-bold">
                {formatINR(featured.basePrice)}
              </p>
            </div>
            <Link
              href={`/sell/${featured.category}/${featured.slug}`}
              className="text-primary font-label text-label-md hover:bg-primary hover:text-on-primary hover:shadow-lg hover:shadow-primary/30 px-4 py-2 rounded-xl transition-all duration-300 flex items-center gap-1 group/btn"
            >
              Get Quote
              <Icon name="arrow_forward" size={16} className="group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
