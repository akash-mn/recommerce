import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/layout/Container";
import { FaqItem } from "@/types/common";

export const homeFaqs: FaqItem[] = [
  {
    question: "How is my device valuation calculated?",
    answer:
      "Our advanced algorithm evaluates your device based on its model, age, physical condition, and current market demand to offer you the most competitive premium price instantly. We constantly monitor market trends to ensure you get top dollar.",
  },
  {
    question: "Do I need to provide the original charger and box?",
    answer:
      "While providing the original accessories and box increases your device's overall valuation, it is not mandatory. You can still sell your device to us for a great price without them. Simply select the available accessories during the evaluation step.",
  },
  {
    question: "Is my personal data safe?",
    answer:
      "Absolutely. We enforce strict data privacy protocols. Our executives assist you in performing a factory reset before the device changes hands. Furthermore, we use certified data erasure software at our facility to guarantee 100% data destruction.",
  },
  {
    question: "Are there any hidden charges for the pickup?",
    answer:
      "No, our doorstep pickup service is completely free. The quote you see online is the exact amount you will receive, provided the device matches the condition you described during the evaluation. We believe in 100% transparency.",
  },
];

export function FAQ({ items = homeFaqs }: { items?: FaqItem[] }) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section className="py-2xl bg-surface border-t border-outline-variant/30 reveal">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Container className="max-w-[48rem]">
        <div className="text-center mb-xl">
          <h2 className="font-headline text-headline-md md:text-headline-lg text-on-surface">
            Frequently Asked Questions
          </h2>
          <p className="font-body text-body-md text-on-surface-variant mt-xs">
            Everything you need to know about selling your premium devices securely.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {items.map((item, i) => (
            <div
              key={item.question}
              className={`border border-outline-variant/40 rounded-2xl p-6 bg-surface-container-lowest premium-card-shadow hover:border-primary/50 hover:shadow-lg transition-all duration-300 reveal delay-${
                i === 0 ? "100" : i === 1 ? "200" : "300"
              }`}
            >
              <details className="group">
                <summary className="flex justify-between items-center gap-4 font-headline text-[18px] cursor-pointer list-none text-on-surface outline-none group-hover:text-primary transition-colors">
                  {item.question}
                  <Icon
                    name="expand_more"
                    className="transition-transform duration-300 group-open:rotate-180 text-primary shrink-0"
                  />
                </summary>
                <div className="overflow-hidden transition-all duration-300 max-h-0 group-open:max-h-96">
                  <p className="text-on-surface-variant font-body text-body-md mt-4 pt-4 border-t border-outline-variant/20 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </details>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
