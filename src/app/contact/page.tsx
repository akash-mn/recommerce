import { Metadata } from "next";
import { buildMetadata } from "@/lib/utils/seo";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Icon } from "@/components/ui/Icon";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us",
  description:
    "Get in touch with the Recommerce team for pickup scheduling, quote questions, or support.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Container as="section" className="py-xl min-h-[60vh]">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]} />

      <div className="grid lg:grid-cols-2 gap-2xl mt-md">
        <div>
          <h1 className="font-headline text-headline-lg text-on-surface mb-sm">Talk to us</h1>
          <p className="font-body text-body-lg text-on-surface-variant leading-relaxed mb-lg">
            Questions about a quote, pickup, or an existing order? Reach out and our team
            replies within a few hours.
          </p>

          <div className="flex flex-col gap-md">
            <ContactRow icon="mail" label="Email" value={siteConfig.contact.email} href={`mailto:${siteConfig.contact.email}`} />
            <ContactRow icon="call" label="Phone" value={siteConfig.contact.phone} href={`tel:${siteConfig.contact.phone}`} />
            <ContactRow icon="chat" label="WhatsApp" value={siteConfig.contact.whatsapp} href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}`} />
            <ContactRow icon="location_on" label="Head Office" value={siteConfig.contact.address} />
          </div>
        </div>

        <ContactForm />
      </div>
    </Container>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: string;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-sm">
      <div className="bg-primary/10 text-primary rounded-xl p-2.5">
        <Icon name={icon} size={20} />
      </div>
      <div>
        <p className="font-label text-label-sm text-on-surface-variant">{label}</p>
        <p className="font-body text-body-md text-on-surface">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} className="hover:opacity-80 transition-opacity">
      {content}
    </a>
  ) : (
    content
  );
}
