import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef } from "react";

export interface SeparatorProps {
  orientation?: "horizontal" | "vertical";
  /** A purely visual separator, hidden from assistive technology. */
  decorative?: boolean;
}

export type SeparatorAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "orientation" | "decorative" | "children"
>;

export default function Separator({
  orientation = "horizontal",
  decorative = true,
  className,
  style,
  ...attributes
}: SeparatorProps & SeparatorAttributes) {
  return (
    <div
      className={cx(
        "not-prose shrink-0 bg-border",
        orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
        className,
      )}
      role={decorative ? "none" : "separator"}
      aria-orientation={decorative ? undefined : orientation}
      style={style}
      {...attributes}
    />
  );
}
//# sourceMappingURL=Separator.tsx.map
