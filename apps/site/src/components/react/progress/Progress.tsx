import { cx } from "../_unframework/cx";
import { type ComponentPropsWithRef, useMemo } from "react";

export interface ProgressProps {
  value?: number;
  max?: number;
}

export type ProgressAttributes = Omit<ComponentPropsWithRef<"div">, "value" | "max" | "children">;

export default function Progress({
  value = 0,
  max = 100,
  className,
  style,
  ...attributes
}: ProgressProps & ProgressAttributes) {
  const percentage = useMemo(() => Math.min(Math.max((value / max) * 100, 0), 100), [value, max]);

  return (
    <div
      className={cx("relative h-1 w-full overflow-hidden rounded-full bg-secondary", className)}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      style={style}
      {...attributes}
    >
      <div
        className="h-full w-full flex-1 bg-primary transition-all"
        style={{ transform: `translateX(-${100 - percentage}%)` }}
      />
    </div>
  );
}
//# sourceMappingURL=Progress.tsx.map
