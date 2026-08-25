"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { getTrendingDevices } from "@/lib/data/devices";
import { formatINR } from "@/lib/utils/format";
import { Icon } from "@/components/ui/Icon";
import { Container } from "@/components/layout/Container";

const delays = ["delay-100", "delay-200", "delay-300", "delay-300"];

export function TrendingModels() {
  const trending = getTrendingDevices(4);
  const carouselRef = useRef<HTMLDivElement>(null);

  function scrollCarousel(direction: number) {
    carouselRef.current?.scrollBy({ left: direction * 344, behavior: "smooth" });
  }

  return (
    <Container as="section" className="pt-lg pb-xl">
      <div className="flex justify-between items-end mb-lg reveal">
        <div>
          <h2 className="font-headline text-headline-md md:text-headline-lg text-on-surface mb-xs">
            Trending Models
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Top value for premium devices.
          </p>
        </div>
        <div className="hidden md:flex gap-3">
          <button
            type="button"
            aria-label="Previous trending models"
            onClick={() => scrollCarousel(-1)}
            className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300 hover:shadow-md hover:-translate-y-1 bg-surface-container-lowest"
          >
            <Icon name="arrow_back" />
          </button>
          <button
            type="button"
            aria-label="Next trending models"
            onClick={() => scrollCarousel(1)}
            className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300 hover:shadow-md hover:-translate-y-1 bg-surface-container-lowest"
          >
            <Icon name="arrow_forward" />
          </button>
        </div>
      </div>

      <div
        ref={carouselRef}
        className="flex gap-md overflow-x-auto hide-scrollbar snap-x snap-mandatory scroll-smooth pt-3 pb-2 -mt-3 -mx-margin-mobile px-margin-mobile md:mx-0 md:px-0"
      >
        {trending.map((device, i) => (
          <Link
            key={device.slug}
            href={`/sell/${device.category}/${device.slug}`}
            className={`min-w-[280px] sm:min-w-[320px] bg-surface-container-lowest rounded-3xl p-md border border-outline-variant/30 premium-card-shadow snap-start flex flex-col gap-sm hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/30 transition-all duration-500 group reveal ${delays[i % delays.length]}`}
          >
            <div className="flex justify-between items-start">
              <span className="bg-surface-container px-3 py-1.5 rounded-lg font-label text-label-sm font-semibold tracking-wide group-hover:bg-primary/5 transition-colors duration-300">
                {device.brand}
              </span>
              <Icon
                name="trending_up"
                className="text-primary bg-primary/5 p-1.5 rounded-full group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="h-40 flex items-center justify-center my-4">
              <Image
                src={`/images/devices/${device.image}.svg`}
                alt={`${device.name} illustration`}
                width={160}
                height={160}
                className="h-full w-auto object-contain mx-auto drop-shadow-xl group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-500 ease-out"
              />
            </div>
            <div>
              <h3 className="font-headline text-[20px] group-hover:text-primary transition-colors duration-300">
                {device.name}
              </h3>
              <p className="font-label text-label-sm text-tertiary mt-2">Get up to</p>
              <p className="font-headline text-primary font-bold text-[28px]">
                {formatINR(device.basePrice)}
              </p>
            </div>
            <span className="w-full mt-4 bg-surface-container group-hover:bg-primary group-hover:text-on-primary group-hover:shadow-lg group-hover:shadow-primary/30 text-on-surface py-3.5 rounded-xl font-label transition-all duration-300 flex justify-center items-center gap-2 font-semibold">
              Sell Now
              <Icon name="arrow_forward" size={16} />
            </span>
          </Link>
        ))}
      </div>
    </Container>
  );
}
