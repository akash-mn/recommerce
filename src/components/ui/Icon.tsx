interface IconProps {
  name: string;
  className?: string;
  filled?: boolean;
  size?: number;
}

/** Thin wrapper around the Material Symbols icon font loaded in the root layout. */
export function Icon({ name, className = "", filled = false, size }: IconProps) {
  return (
    <span
      className={`material-symbols-outlined select-none ${className}`}
      style={{
        fontVariationSettings: `'FILL' ${filled ? 1 : 0}`,
        fontSize: size ? `${size}px` : undefined,
      }}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}
