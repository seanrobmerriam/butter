import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface AccordionLabelSlots {
  children?: ReactNode;
}

export type AccordionLabelAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function AccordionLabel({
  children,
  className,
  style,
  ...attributes
}: AccordionLabelSlots & AccordionLabelAttributes) {
  return (
    <span
      className={cx("block", className)}
      data-accordion-label="true"
      style={style}
      {...attributes}
    >
      {children}
    </span>
  );
}
//# sourceMappingURL=AccordionLabel.tsx.map
