import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface AspectRatioProps {
  /** Width divided by height (default 16 / 9). */
  ratio?: number;
}

export interface AspectRatioSlots {
  children?: ReactNode;
}

export type AspectRatioAttributes = Omit<ComponentPropsWithRef<"div">, "ratio" | "children">;

export default function AspectRatio({
  ratio = 1.7777777777777777,
  children,
  className,
  style,
  ...attributes
}: AspectRatioProps & AspectRatioSlots & AspectRatioAttributes) {
  return (
    <div
      className={cx("relative w-full", className)}
      style={{ paddingBottom: `${100 / ratio}%`, ...style }}
      {...attributes}
    >
      <div className="absolute inset-0">{children}</div>
    </div>
  );
}
//# sourceMappingURL=AspectRatio.tsx.map
