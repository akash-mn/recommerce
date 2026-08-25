import Link from "next/link";
import Image from "next/image";
import { categories } from "@/lib/data/categories";
import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/layout/Container";

const delays = ["delay-100", "delay-200", "delay-300", "delay-300"];

export function Categories() {
  return (
    <Container as="section" className="py-xl">
      <div className="text-center mb-xl reveal">
        <h2 className="font-headline text-headline-md md:text-headline-lg text-on-surface mb-xs">
          What would you like to sell?
        </h2>
        <p className="font-body text-body-md text-on-surface-variant max-w-[42rem] mx-auto">
          Select a category to get started with your premium appraisal.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
        {categories.map((cat, i) => (
          <Link
            key={cat.slug}
            href={`/sell/${cat.slug}`}
            className={`group bg-surface-container-lowest border border-outline-variant/40 rounded-3xl p-md flex flex-col justify-between h-[320px] hover:-translate-y-3 transition-all duration-500 premium-card-shadow hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/30 relative overflow-hidden reveal ${delays[i]}`}
          >
            <div
              aria-hidden="true"
              className="absolute -right-12 -top-12 w-48 h-48 bg-surface rounded-full transition-transform duration-700 group-hover:scale-150 group-hover:bg-primary/5 z-0"
            />
            <div className="relative z-10 flex justify-between items-start">
              <h3 className="font-headline text-[24px] text-on-surface">{cat.name}</h3>
              <div className="bg-surface-container group-hover:bg-primary/10 p-2 rounded-xl transition-colors duration-300 shadow-sm border border-transparent group-hover:border-primary/20">
                <Icon
                  name={cat.icon}
                  className="text-on-surface-variant group-hover:text-primary transition-colors"
                />
              </div>
            </div>
            <div className="relative z-10 mt-auto flex flex-col items-center">
              <Image
                src={`/images/devices/${cat.image}.svg`}
                alt={`${cat.name} category illustration`}
                width={140}
                height={140}
                className="w-36 h-36 object-contain mb-6 group-hover:scale-110 group-hover:-translate-y-2 transition-all duration-500 ease-out drop-shadow-md"
              />
              <span className="flex items-center text-primary font-label text-label-md group-hover:gap-2 transition-all duration-300 opacity-80 group-hover:opacity-100 font-semibold">
                Calculate Value
                <Icon name="arrow_forward" size={16} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
