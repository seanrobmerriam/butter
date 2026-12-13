import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface LabelProps {
  /** Shows a required marker after the text. */
  required?: boolean;
}

export interface LabelSlots {
  children?: ReactNode;
}

export type LabelAttributes = Omit<ComponentPropsWithRef<"label">, "required" | "children">;

export default function Label({
  required = false,
  children,
  className,
  style,
  ...attributes
}: LabelProps & LabelSlots & LabelAttributes) {
  return (
    <label
      className={cx(
        "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className,
      )}
      style={style}
      {...attributes}
    >
      {children}
      {required ? <span className="text-destructive ml-1">*</span> : null}
    </label>
  );
}
//# sourceMappingURL=Label.tsx.map
