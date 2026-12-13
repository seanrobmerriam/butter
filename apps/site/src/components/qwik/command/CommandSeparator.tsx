import { type CSSProperties, type ClassList, type PropsOf, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <div
      class={["-mx-1 h-px bg-border", className]}
      role="separator"
      data-command-separator="true"
      style={style}
      {...attributes}
    />
  );
});
//# sourceMappingURL=CommandSeparator.tsx.map
