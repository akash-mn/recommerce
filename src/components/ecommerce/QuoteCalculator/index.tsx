"use client";

import { useMemo, useState } from "react";
import { Device, DeviceCondition } from "@/types/device";
import { calculateQuote } from "@/lib/services/device.service";
import { formatINR } from "@/lib/utils/format";
import { Icon } from "@/components/ui/Icon";
import { LinkButton } from "@/components/ui/Button";

const conditions: { value: DeviceCondition; label: string; hint: string }[] = [
  { value: "flawless", label: "Flawless", hint: "No scratches, works perfectly" },
  { value: "good", label: "Good", hint: "Minor signs of use" },
  { value: "fair", label: "Fair", hint: "Visible scratches/dents" },
  { value: "damaged", label: "Damaged", hint: "Cracked screen or not working" },
];

export function QuoteCalculator({ device }: { device: Device }) {
  const [storage, setStorage] = useState(device.variants[device.variants.length - 1].storage);
  const [condition, setCondition] = useState<DeviceCondition>("flawless");

  const quote = useMemo(
    () => calculateQuote(device, storage, condition),
    [device, storage, condition]
  );

  return (
    <div className="bg-surface-container-lowest rounded-3xl border border-outline-variant/30 p-md md:p-lg premium-shadow flex flex-col gap-lg">
      <div>
        <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wide">
          Step 1
        </span>
        <h2 className="font-headline text-headline-sm text-on-surface mb-sm mt-1">
          Select storage
        </h2>
        <div className="flex flex-wrap gap-2">
          {device.variants.map((v) => (
            <button
              key={v.storage}
              type="button"
              onClick={() => setStorage(v.storage)}
              className={`px-4 py-2.5 rounded-xl border font-label text-label-md transition-all ${
                storage === v.storage
                  ? "bg-primary text-on-primary border-primary shadow-md shadow-primary/20"
                  : "border-outline-variant/50 text-on-surface hover:border-primary/50"
              }`}
            >
              {v.storage}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wide">
          Step 2
        </span>
        <h2 className="font-headline text-headline-sm text-on-surface mb-sm mt-1">
          Describe the condition
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {conditions.map((c) => (
            <button
              key={c.value}
              type="button"
              onClick={() => setCondition(c.value)}
              className={`text-left p-4 rounded-xl border transition-all ${
                condition === c.value
                  ? "bg-primary/5 border-primary shadow-sm"
                  : "border-outline-variant/50 hover:border-primary/40"
              }`}
            >
              <span
                className={`block font-label text-label-md font-semibold ${
                  condition === c.value ? "text-primary" : "text-on-surface"
                }`}
              >
                {c.label}
              </span>
              <span className="block font-body text-body-md text-on-surface-variant text-sm mt-0.5">
                {c.hint}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl bg-surface-container p-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md">
        <div>
          <span className="font-label text-label-sm text-tertiary block mb-1">
            Your estimated quote
          </span>
          <p className="font-headline text-[36px] text-primary font-bold">
            {formatINR(quote.estimate)}
          </p>
        </div>
        <LinkButton
          href="/contact"
          variant="primary"
          size="lg"
          icon={<Icon name="arrow_forward" size={18} />}
        >
          Schedule Free Pickup
        </LinkButton>
      </div>
    </div>
  );
}
