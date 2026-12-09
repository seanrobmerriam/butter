import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export interface LabelProps {
  /** Shows a required marker after the text. */
  required?: boolean;
}

export default component$<
  LabelProps &
    Omit<PropsOf<"label">, "required" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ required = false, class: className, style, ...attributes }) => {
  return (
    <label
      class={[
        "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
        className,
      ]}
      style={style}
      {...attributes}
    >
      <Slot />
      {required ? <span class="text-destructive ml-1">*</span> : null}
    </label>
  );
});
//# sourceMappingURL=Label.tsx.map
