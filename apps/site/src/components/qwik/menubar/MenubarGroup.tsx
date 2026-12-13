import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <div role="group" class={className} style={style} {...attributes}>
      <Slot />
    </div>
  );
});
//# sourceMappingURL=MenubarGroup.tsx.map
