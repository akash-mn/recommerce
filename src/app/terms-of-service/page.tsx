import { Metadata } from "next";
import { buildMetadata } from "@/lib/utils/seo";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description: "The terms that govern your use of Recommerce.",
  path: "/terms-of-service",
});

export default function TermsPage() {
  return (
    <Container as="section" className="py-xl min-h-[60vh] max-w-[48rem]">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Terms of Service", href: "/terms-of-service" }]} />
      <h1 className="font-headline text-headline-lg text-on-surface mt-md mb-md">
        Terms of Service
      </h1>
      <div className="flex flex-col gap-md font-body text-body-md text-on-surface-variant leading-relaxed">
        <p>Last updated: January 2026.</p>
        <p>
          By using {siteConfig.name}, you agree to provide accurate information about your
          device&rsquo;s condition. Final quotes are confirmed on-site by our pickup executive
          and may be adjusted if the device&rsquo;s condition differs materially from what was
          described online.
        </p>
        <h2 className="font-headline text-headline-sm text-on-surface mt-sm">Ownership</h2>
        <p>
          You confirm that you are the legal owner of any device submitted for sale and that
          it is free of any financing lien, loss/theft report, or activation lock.
        </p>
        <h2 className="font-headline text-headline-sm text-on-surface mt-sm">Payments</h2>
        <p>
          Payment is made via UPI immediately after our executive verifies the device at the
          time of pickup.
        </p>
      </div>
    </Container>
  );
}
