import { Metadata } from "next";
import { buildMetadata } from "@/lib/utils/seo";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { FAQ, homeFaqs } from "@/components/home/FAQ";
import { FaqItem } from "@/types/common";

export const metadata: Metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about device valuation, doorstep pickup, payment, and data safety on Recommerce.",
  path: "/faq",
});

const moreFaqs: FaqItem[] = [
  {
    question: "How long does the doorstep pickup take?",
    answer:
      "Most pickups are completed within 24-48 hours of scheduling, and same-day slots are available in most serviceable cities including Bengaluru, Hyderabad, Mumbai and Delhi.",
  },
  {
    question: "What if my device doesn't match the condition I selected?",
    answer:
      "Our executive will re-verify the condition on-site and offer a revised quote before pickup. You are always free to decline and keep your device — there is no obligation.",
  },
  {
    question: "Which cities do you currently operate in?",
    answer:
      "We currently offer doorstep pickup in Bengaluru, Hyderabad, Mumbai, Delhi, Pune and Chennai, with more cities being added regularly.",
  },
];

export default function FaqPage() {
  const allFaqs = [...homeFaqs, ...moreFaqs];

  return (
    <>
      <Container as="section" className="pt-xl pb-md min-h-[20vh]">
        <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "FAQ", href: "/faq" }]} />
        <h1 className="font-headline text-headline-lg text-on-surface mt-md">
          Frequently asked questions
        </h1>
      </Container>
      <FAQ items={allFaqs} />
    </>
  );
}
