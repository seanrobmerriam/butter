import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"span">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <span data-sheet-close="true" class={["contents", className]} style={style} {...attributes}>
      <Slot />
    </span>
  );
});
//# sourceMappingURL=SheetClose.tsx.map
