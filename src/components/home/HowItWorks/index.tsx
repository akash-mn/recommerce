import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/layout/Container";
import { ProcessStep } from "@/types/common";

const steps: ProcessStep[] = [
  {
    title: "1. Check Value",
    description:
      "Select your device condition and get an instant, competitive quote backed by market data.",
    icon: "calculate",
  },
  {
    title: "2. Free Pickup",
    description: "Schedule a secure, white-glove doorstep pickup at your preferred time and location.",
    icon: "local_shipping",
  },
  {
    title: "3. Instant Payment",
    description:
      "Device verified. Money transferred to your account instantly before our executive leaves.",
    icon: "payments",
  },
];

export function HowItWorks() {
  return (
    <section className="py-2xl bg-surface-container-lowest border-t border-outline-variant/30 relative overflow-hidden reveal">
      <Container className="relative z-10">
        <div className="text-center mb-2xl">
          <h2 className="font-headline text-headline-md md:text-headline-lg text-on-surface">
            The Premium Appraisal Process
          </h2>
          <p className="font-body text-body-md text-on-surface-variant mt-xs max-w-[42rem] mx-auto">
            Simple, secure, and completed from the comfort of your home or office.
          </p>
        </div>

        <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-xl md:gap-4 max-w-[64rem] mx-auto">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-[40px] left-[15%] right-[15%] h-0.5 bg-outline-variant/50 -translate-y-1/2 z-0"
          />
          {steps.map((step, i) => (
            <div
              key={step.title}
              className={`relative z-10 flex flex-col items-center text-center w-full md:w-1/3 group reveal delay-${
                i === 0 ? "100" : i === 1 ? "200" : "300"
              }`}
            >
              <div
                className={`w-20 h-20 rounded-2xl bg-surface-container-lowest flex items-center justify-center mb-md transition-all duration-300 transform group-hover:-translate-y-2 ${
                  i === 0
                    ? "border-2 border-primary shadow-[0_0_0_8px_rgba(120,0,38,0.1)] group-hover:bg-primary group-hover:shadow-[0_0_0_12px_rgba(120,0,38,0.15)]"
                    : "border-2 border-outline-variant/50 bg-white group-hover:border-primary group-hover:shadow-[0_0_0_8px_rgba(120,0,38,0.1)]"
                }`}
              >
                <Icon
                  name={step.icon}
                  size={32}
                  className={`transition-colors ${
                    i === 0
                      ? "text-primary group-hover:text-on-primary"
                      : "text-tertiary group-hover:text-primary"
                  }`}
                />
              </div>
              <h3 className="font-headline text-[22px] text-on-surface group-hover:text-primary transition-colors duration-300">
                {step.title}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant mt-2 max-w-[280px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
