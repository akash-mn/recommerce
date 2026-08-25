import { Icon } from "@/components/ui/Icon";

export function Rating({
  value,
  count,
  size = 16,
}: {
  value: number;
  count?: number;
  size?: number;
}) {
  const rounded = Math.round(value * 2) / 2;
  return (
    <div className="flex items-center gap-1" aria-label={`Rated ${value} out of 5`}>
      <div className="flex" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i + 1 <= rounded;
          const half = !filled && i + 0.5 === rounded;
          return (
            <Icon
              key={i}
              name={half ? "star_half" : "star"}
              filled={filled || half}
              size={size}
              className={filled || half ? "text-primary" : "text-outline-variant"}
            />
          );
        })}
      </div>
      <span className="font-label text-label-sm text-on-surface-variant">
        {value.toFixed(1)}
        {typeof count === "number" && ` (${count.toLocaleString("en-IN")})`}
      </span>
    </div>
  );
}
