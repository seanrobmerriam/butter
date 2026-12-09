import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"span">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <span
      class={["ml-auto text-xs tracking-widest text-muted-foreground", className]}
      style={style}
      {...attributes}
    >
      <Slot />
    </span>
  );
});
//# sourceMappingURL=ContextMenuShortcut.tsx.map
