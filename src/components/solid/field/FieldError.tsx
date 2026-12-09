import { cx } from "../_unframework/cx";
import { FieldIdsKey, FieldInvalidKey } from "./Field";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface FieldErrorSlots {
  children?: JSX.Element;
}

export default function FieldError(
  props: FieldErrorSlots &
    Omit<ComponentProps<"p">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const ids = useContext(FieldIdsKey);
  const valid = createMemo(() => false);
  const invalid = useContext(FieldInvalidKey) ?? {
    get value() {
      return valid();
    },
  };

  return (
    <p
      id={ids?.error}
      class={cx(
        "text-sm font-medium text-destructive",
        invalid.value ? null : "hidden",
        props.class,
      )}
      data-field-error="true"
      role="alert"
      {...others}
    >
      {props.children}
    </p>
  );
}
//# sourceMappingURL=FieldError.tsx.map
