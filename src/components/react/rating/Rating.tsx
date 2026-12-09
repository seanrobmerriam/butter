import { cx } from "../_unframework/cx";
import { type ComponentPropsWithRef, useMemo } from "react";

export interface RatingProps {
  /** Rating value; fractions render partially filled stars (e.g. 4.5). */
  value: number;
  max?: number;
  /** Custom accessible label. Defaults to "Rated {value} out of {max}". */
  label?: string;
}

export type RatingAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "value" | "max" | "label" | "children"
>;

const starPath =
  "M12 2l2.917 6.256 6.855.834-5.056 4.702 1.325 6.774L12 17.207l-6.041 3.359 1.325-6.774-5.056-4.702 6.855-.834L12 2z";

export default function Rating({
  value,
  max = 5,
  label,
  className,
  style,
  ...attributes
}: RatingProps & RatingAttributes) {
  const clamped = useMemo(() => Math.max(0, Math.min(value, max)), [value, max]);
  const stars = useMemo(
    () =>
      Array.from({ length: max }, (_, index) => ({
        index,
        fill: Math.max(0, Math.min(1, clamped - index)),
      })),
    [max, clamped],
  );

  return (
    <div
      className={cx("inline-flex items-center gap-0.5 [&_svg]:size-4", className)}
      role="img"
      aria-label={label ?? `Rated ${clamped} out of ${max}`}
      data-rating="true"
      style={style}
      {...attributes}
    >
      {stars.map((star) => (
        <span key={star.index} className="relative shrink-0">
          <svg
            className="text-muted-foreground/40"
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d={starPath} />
          </svg>
          {star.fill > 0 ? (
            <span
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${star.fill * 100}%` }}
            >
              <svg
                className="text-primary"
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d={starPath} />
              </svg>
            </span>
          ) : null}
        </span>
      ))}
    </div>
  );
}
//# sourceMappingURL=Rating.tsx.map
