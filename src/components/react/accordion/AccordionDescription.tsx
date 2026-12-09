import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface AccordionDescriptionSlots {
  children?: ReactNode;
}

export type AccordionDescriptionAttributes = Omit<ComponentPropsWithRef<"span">, "children">;

export default function AccordionDescription({
  children,
  className,
  style,
  ...attributes
}: AccordionDescriptionSlots & AccordionDescriptionAttributes) {
  return (
    <span
      className={cx("block text-sm font-normal text-muted-foreground", className)}
      data-accordion-description="true"
      style={style}
      {...attributes}
    >
      {children}
    </span>
  );
}
//# sourceMappingURL=AccordionDescription.tsx.map
