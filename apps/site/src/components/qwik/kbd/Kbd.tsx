import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"kbd">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <kbd
      class={[
        "inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded border border-border bg-muted font-mono text-[10px] font-medium text-muted-foreground select-none",
        className,
      ]}
      style={style}
      {...attributes}
    >
      <Slot />
    </kbd>
  );
});
//# sourceMappingURL=Kbd.tsx.map
