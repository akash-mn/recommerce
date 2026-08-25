import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

export function CTA() {
  return (
    <Container as="section" className="py-xl reveal">
      <div className="relative overflow-hidden rounded-3xl bg-primary text-on-primary px-md md:px-2xl py-xl md:py-2xl text-center premium-shadow">
        <div
          aria-hidden="true"
          className="absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 -right-16 w-80 h-80 bg-white/10 rounded-full blur-3xl"
        />
        <div className="relative z-10 max-w-[42rem] mx-auto flex flex-col items-center gap-md">
          <Icon name="bolt" size={40} filled className="text-inverse-primary" />
          <h2 className="font-headline text-headline-md md:text-headline-lg">
            Know your device&rsquo;s worth in 60 seconds
          </h2>
          <p className="font-body text-body-md text-on-primary/85 leading-relaxed">
            No haggling, no store visits. Get a locked-in quote online and get paid the moment
            our executive verifies your device at your doorstep.
          </p>
          <LinkButton
            href="/sell"
            variant="dark"
            size="lg"
            icon={<Icon name="arrow_forward" size={18} />}
            className="!bg-on-surface hover:!bg-surface-container-lowest hover:!text-primary mt-sm"
          >
            Get My Free Quote
          </LinkButton>
        </div>
      </div>
    </Container>
  );
}
