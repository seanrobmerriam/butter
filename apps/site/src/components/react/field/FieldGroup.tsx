import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface FieldGroupSlots {
  children?: ReactNode;
}

export type FieldGroupAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function FieldGroup({
  children,
  className,
  style,
  ...attributes
}: FieldGroupSlots & FieldGroupAttributes) {
  return (
    <div
      className={cx("grid gap-6", className)}
      data-field-group="true"
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}
//# sourceMappingURL=FieldGroup.tsx.map
