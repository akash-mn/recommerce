import { Metadata } from "next";
import { buildMetadata } from "@/lib/utils/seo";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description:
    "Recommerce is India's premium device recommerce platform — trusted for instant, fair valuations and certified data-safe pickups.",
  path: "/about",
});

const values = [
  { icon: "verified", title: "Fair valuations", body: "Prices backed by live market data, not lowball guesses." },
  { icon: "lock", title: "Certified data erasure", body: "Every device is wiped to industry standards before resale." },
  { icon: "bolt", title: "Instant payment", body: "UPI transfer the moment your device is verified — no waiting." },
];

export default function AboutPage() {
  return (
    <Container as="section" className="py-xl min-h-[60vh] max-w-[56rem]">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About Us", href: "/about" }]} />

      <h1 className="font-headline text-headline-lg text-on-surface mt-md mb-md">
        Premium trust for your high-value devices
      </h1>
      <p className="font-body text-body-lg text-on-surface-variant leading-relaxed mb-2xl">
        Recommerce was built to fix the most frustrating parts of selling a used phone or
        laptop: unreliable quotes, sketchy in-person meetups, and slow payments. We combine
        real-time market data with a doorstep executive network across India&rsquo;s major
        cities to make selling your device as fast and safe as buying one.
      </p>

      <div className="grid sm:grid-cols-3 gap-md">
        {values.map((v) => (
          <div
            key={v.title}
            className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl p-md premium-card-shadow"
          >
            <Icon name={v.icon} filled className="text-primary mb-sm" size={28} />
            <h2 className="font-headline text-[18px] text-on-surface mb-1">{v.title}</h2>
            <p className="font-body text-body-md text-on-surface-variant">{v.body}</p>
          </div>
        ))}
      </div>
    </Container>
  );
}
