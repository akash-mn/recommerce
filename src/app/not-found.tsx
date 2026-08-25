import { Metadata } from "next";
import { buildMetadata } from "@/lib/utils/seo";
import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: "Page Not Found",
  noIndex: true,
  path: "/404",
});

export default function NotFound() {
  return (
    <Container as="section" className="py-2xl min-h-[70vh] flex flex-col items-center text-center justify-center gap-md">
      <div className="bg-primary/10 text-primary rounded-full p-5">
        <Icon name="search_off" size={40} />
      </div>
      <h1 className="font-headline text-headline-lg text-on-surface">Page not found</h1>
      <p className="font-body text-body-lg text-on-surface-variant max-w-[28rem]">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved. Try searching
        for your device or head back home.
      </p>
      <div className="flex flex-wrap gap-sm justify-center mt-sm">
        <LinkButton href="/" variant="primary" icon={<Icon name="home" size={16} />}>
          Back to Home
        </LinkButton>
        <LinkButton href="/sell" variant="outline" icon={<Icon name="sell" size={16} />}>
          Sell a Device
        </LinkButton>
      </div>
    </Container>
  );
}
