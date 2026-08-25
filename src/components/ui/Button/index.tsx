import Link from "next/link";
import { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "dark" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

interface BaseProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  className?: string;
  children: ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-primary text-on-primary hover:bg-primary-container shadow-lg shadow-primary/20 hover:-translate-y-0.5 hover:shadow-primary/30",
  dark: "bg-on-surface text-surface-container-lowest hover:bg-primary shadow-lg shadow-on-surface/10 hover:shadow-primary/30 hover:-translate-y-0.5",
  ghost:
    "bg-surface-container text-on-surface hover:bg-primary hover:text-on-primary hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5",
  outline:
    "bg-transparent border border-outline-variant/50 text-on-surface hover:border-primary hover:text-primary hover:shadow-md hover:-translate-y-0.5",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-label-sm",
  md: "px-5 py-2.5 text-label-md",
  lg: "px-6 py-3.5 text-label-md",
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-label font-semibold tracking-wide transition-all duration-300 scale-95 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

export function Button({
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "right",
  className = "",
  children,
  ...rest
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...rest}
    >
      {icon && iconPosition === "left" && icon}
      {children}
      {icon && iconPosition === "right" && icon}
    </button>
  );
}

export function LinkButton({
  href,
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "right",
  className = "",
  children,
}: BaseProps & { href: string }) {
  return (
    <Link
      href={href}
      className={`${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {icon && iconPosition === "left" && icon}
      {children}
      {icon && iconPosition === "right" && icon}
    </Link>
  );
}
