import { cx } from "../_unframework/cx";
import { FieldIdsKey } from "./Field";
import { type ComponentPropsWithRef, type ReactNode, use } from "react";

export interface FieldLabelProps {
  /** Shows a required marker after the text. */
  required?: boolean;
}

export interface FieldLabelSlots {
  children?: ReactNode;
}

export type FieldLabelAttributes = Omit<ComponentPropsWithRef<"label">, "required" | "children">;

export default function FieldLabel({
  required = false,
  children,
  className,
  style,
  ...attributes
}: FieldLabelProps & FieldLabelSlots & FieldLabelAttributes) {
  const ids = use(FieldIdsKey);

  return (
    <label
      htmlFor={ids?.control}
      className={cx(
        "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className,
      )}
      data-field-label="true"
      style={style}
      {...attributes}
    >
      {children}
      {required ? <span className="text-destructive ml-1">*</span> : null}
    </label>
  );
}
//# sourceMappingURL=FieldLabel.tsx.map
