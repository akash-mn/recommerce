"use client";

import { useEffect } from "react";
import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Replace with real error reporting (Sentry, etc.) in production.
    console.error(error);
  }, [error]);

  return (
    <Container as="section" className="py-2xl min-h-[70vh] flex flex-col items-center text-center justify-center gap-md">
      <div className="bg-error-container text-error rounded-full p-5">
        <Icon name="error" size={40} />
      </div>
      <h1 className="font-headline text-headline-lg text-on-surface">Something went wrong</h1>
      <p className="font-body text-body-lg text-on-surface-variant max-w-[28rem]">
        We hit an unexpected error. Please try again — if this keeps happening, contact
        support.
      </p>
      <Button onClick={reset} variant="primary" icon={<Icon name="refresh" size={16} />}>
        Try Again
      </Button>
    </Container>
  );
}
