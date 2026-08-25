import { Metadata } from "next";
import { buildMetadata } from "@/lib/utils/seo";
import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/Button";

export const metadata: Metadata = buildMetadata({
  title: "My Account",
  noIndex: true,
  path: "/account",
});

// Auth-ready stub: wire up your provider of choice (NextAuth, Clerk, etc.)
// and gate this route with middleware once auth is in place.
export default function AccountPage() {
  return (
    <Container as="section" className="py-2xl min-h-[70vh] flex flex-col items-center text-center justify-center gap-md">
      <div className="bg-primary/10 text-primary rounded-full p-5">
        <Icon name="person" size={40} />
      </div>
      <h1 className="font-headline text-headline-lg text-on-surface">Sign in to your account</h1>
      <p className="font-body text-body-lg text-on-surface-variant max-w-[28rem]">
        Track pickups, view past sales, and manage your saved addresses. Authentication isn&rsquo;t
        wired up yet in this build — plug in your provider of choice here.
      </p>
      <LinkButton href="/" variant="primary" icon={<Icon name="home" size={16} />}>
        Back to Home
      </LinkButton>
    </Container>
  );
}
