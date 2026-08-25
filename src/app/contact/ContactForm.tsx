"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Wire this up to your backend/email provider of choice.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-3xl p-lg premium-card-shadow flex flex-col items-center text-center gap-sm">
        <Icon name="check_circle" filled size={40} className="text-tertiary" />
        <h2 className="font-headline text-headline-sm text-on-surface">Message sent</h2>
        <p className="font-body text-body-md text-on-surface-variant">
          Thanks for reaching out — our team will get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface-container-lowest border border-outline-variant/30 rounded-3xl p-lg premium-card-shadow flex flex-col gap-md"
    >
      <Input id="name" name="name" label="Full name" placeholder="Your name" required />
      <Input id="email" name="email" type="email" label="Email" placeholder="you@example.com" required />
      <Input id="phone" name="phone" type="tel" label="Phone" placeholder="+91 98765 43210" />
      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="font-label text-label-md text-on-surface-variant">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder="How can we help?"
          className="w-full rounded-input border border-outline-variant/50 bg-surface-container-lowest px-4 py-3 font-body text-body-md text-on-surface placeholder-outline input-focus focus:outline-none transition-all duration-300"
        />
      </div>
      <Button type="submit" variant="primary" size="lg" icon={<Icon name="send" size={16} />}>
        Send Message
      </Button>
    </form>
  );
}
