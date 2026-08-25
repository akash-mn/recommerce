import { Hero } from "@/components/home/Hero";
import { Categories } from "@/components/home/Categories";
import { TrendingModels } from "@/components/home/TrendingModels";
import { HowItWorks } from "@/components/home/HowItWorks";
import { FAQ } from "@/components/home/FAQ";

// Homepage is static and can be fully pre-rendered + CDN-cached — good for
// TTFB/LCP, which are Core Web Vitals Google factors into ranking.
export const dynamic = "force-static";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Categories />
      <TrendingModels />
      <HowItWorks />
      <FAQ />
    </>
  );
}
