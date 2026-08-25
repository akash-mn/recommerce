import { ReactNode } from "react";

type Variant = "primary" | "tertiary" | "neutral" | "success" | "error";

const variantClasses: Record<Variant, string> = {
  primary: "bg-primary/10 text-primary",
  tertiary: "bg-tertiary/10 text-tertiary",
  neutral: "bg-surface-container text-on-surface-variant",
  success: "bg-tertiary-container/20 text-tertiary",
  error: "bg-error-container text-error",
};

export function Badge({
  children,
  variant = "primary",
  className = "",
}: {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded font-label text-[10px] font-bold uppercase tracking-widest px-2 py-1 ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
