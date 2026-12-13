import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef } from "react";

export type ButtonGroupSeparatorOrientation = "horizontal" | "vertical";

export interface ButtonGroupSeparatorProps {
  orientation?: ButtonGroupSeparatorOrientation;
}

export type ButtonGroupSeparatorAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "orientation" | "children"
>;

export default function ButtonGroupSeparator({
  orientation = "vertical",
  className,
  style,
  ...attributes
}: ButtonGroupSeparatorProps & ButtonGroupSeparatorAttributes) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cx(
        "bg-border self-stretch",
        orientation === "horizontal" ? "h-px w-full" : "w-px",
        className,
      )}
      style={style}
      {...attributes}
    />
  );
}
//# sourceMappingURL=ButtonGroupSeparator.tsx.map
