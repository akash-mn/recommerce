import { ReactNode } from "react";

export function Container({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
}) {
  return (
    <Tag className={`px-margin-mobile md:px-margin-desktop max-w-max-width mx-auto ${className}`}>
      {children}
    </Tag>
  );
}
