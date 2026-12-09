import { cx } from "../_unframework/cx";
import { FieldIdsKey, FieldInvalidKey } from "./Field";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface FieldErrorSlots {
  children?: ReactNode;
}

export type FieldErrorAttributes = Omit<ComponentPropsWithRef<"p">, "children">;

export default function FieldError({
  children,
  className,
  style,
  ...attributes
}: FieldErrorSlots & FieldErrorAttributes) {
  const ids = use(FieldIdsKey);
  const valid = useMemo(() => false, []);
  const invalid = use(FieldInvalidKey) ?? refObject(valid);

  return (
    <p
      id={ids?.error}
      className={cx(
        "text-sm font-medium text-destructive",
        invalid.value ? null : "hidden",
        className,
      )}
      data-field-error="true"
      role="alert"
      style={style}
      {...attributes}
    >
      {children}
    </p>
  );
}

/** A provided ref as its consumers read it: a `value` getter over the state. */
function refObject<T>(value: T): { readonly value: T } {
  return {
    get value() {
      return value;
    },
  };
}
//# sourceMappingURL=FieldError.tsx.map
