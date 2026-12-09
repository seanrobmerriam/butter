import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <div class={["grid gap-6", className]} data-field-group="true" style={style} {...attributes}>
      <Slot />
    </div>
  );
});
//# sourceMappingURL=FieldGroup.tsx.map
