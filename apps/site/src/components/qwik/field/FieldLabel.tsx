import { FieldIdsKey } from "./Field";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useContext,
} from "@qwik.dev/core";

export interface FieldLabelProps {
  /** Shows a required marker after the text. */
  required?: boolean;
}

export default component$<
  FieldLabelProps &
    Omit<PropsOf<"label">, "required" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ required = false, class: className, style, ...attributes }) => {
  const ids = useContext(FieldIdsKey, (provided?) => provided);

  return (
    <label
      for={ids?.control}
      class={[
        "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className,
      ]}
      data-field-label="true"
      style={style}
      {...attributes}
    >
      <Slot />
      {required ? <span class="text-destructive ml-1">*</span> : null}
    </label>
  );
});
//# sourceMappingURL=FieldLabel.tsx.map
