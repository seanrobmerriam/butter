import { FieldIdsKey, FieldInvalidKey } from "./Field";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"p">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  const ids = useContext(FieldIdsKey, (provided?) => provided);
  const valid = useComputed$(() => false);
  const invalid = useContext(FieldInvalidKey, (provided?) =>
    provided === undefined ? valid : provided,
  );

  return (
    <p
      id={ids?.error}
      class={["text-sm font-medium text-destructive", invalid.value ? null : "hidden", className]}
      data-field-error="true"
      role="alert"
      style={style}
      {...attributes}
    >
      <Slot />
    </p>
  );
});
//# sourceMappingURL=FieldError.tsx.map
