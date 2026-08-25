import { Metadata } from "next";
import { buildMetadata } from "@/lib/utils/seo";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Recommerce collects, uses, and protects your personal data.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <Container as="section" className="py-xl min-h-[60vh] max-w-[48rem]">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Privacy Policy", href: "/privacy-policy" }]} />
      <h1 className="font-headline text-headline-lg text-on-surface mt-md mb-md">
        Privacy Policy
      </h1>
      <div className="prose-like flex flex-col gap-md font-body text-body-md text-on-surface-variant leading-relaxed">
        <p>Last updated: January 2026.</p>
        <p>
          {siteConfig.legalName} (&ldquo;Recommerce&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;)
          collects the personal information you provide when requesting a device valuation,
          scheduling a pickup, or contacting support — including your name, phone number,
          email, address, and device details.
        </p>
        <h2 className="font-headline text-headline-sm text-on-surface mt-sm">
          How we use your data
        </h2>
        <p>
          We use this information solely to generate quotes, coordinate doorstep pickups,
          process payments, and provide customer support. We do not sell your personal data
          to third parties.
        </p>
        <h2 className="font-headline text-headline-sm text-on-surface mt-sm">Data erasure</h2>
        <p>
          Any personal data stored on a device you sell to us is permanently destroyed using
          certified data-wiping software as part of our refurbishment process.
        </p>
        <h2 className="font-headline text-headline-sm text-on-surface mt-sm">Contact us</h2>
        <p>
          For privacy-related questions, email us at{" "}
          <a href={`mailto:${siteConfig.contact.email}`} className="text-primary">
            {siteConfig.contact.email}
          </a>
          .
        </p>
      </div>
    </Container>
  );
}
