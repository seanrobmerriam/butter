import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export type ButtonGroupOrientation = "horizontal" | "vertical";

export interface ButtonGroupProps {
  orientation?: ButtonGroupOrientation;
}

export interface ButtonGroupSlots {
  children?: ReactNode;
}

export type ButtonGroupAttributes = Omit<ComponentPropsWithRef<"div">, "orientation" | "children">;

const orientationStyles: Record<ButtonGroupOrientation, string> = {
  horizontal: [
    "flex-row",
    "[&>*:not(:first-child):not(:last-child)]:rounded-none",
    "[&>*:first-child:not(:last-child)]:rounded-r-none",
    "[&>*:last-child:not(:first-child)]:rounded-l-none",
    "[&>*:not(:first-child)]:-ml-px",
  ].join(" "),
  vertical: [
    "flex-col",
    "[&>*:not(:first-child):not(:last-child)]:rounded-none",
    "[&>*:first-child:not(:last-child)]:rounded-b-none",
    "[&>*:last-child:not(:first-child)]:rounded-t-none",
    "[&>*:not(:first-child)]:-mt-px",
  ].join(" "),
};

export default function ButtonGroup({
  orientation = "horizontal",
  children,
  className,
  style,
  ...attributes
}: ButtonGroupProps & ButtonGroupSlots & ButtonGroupAttributes) {
  return (
    <div
      role="group"
      className={cx("inline-flex", orientationStyles[orientation], className)}
      data-orientation={orientation}
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=ButtonGroup.tsx.map
