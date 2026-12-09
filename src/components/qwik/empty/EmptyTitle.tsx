import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"h3">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <h3 class={["text-sm font-medium", className]} style={style} {...attributes}>
      <Slot />
    </h3>
  );
});
//# sourceMappingURL=EmptyTitle.tsx.map
