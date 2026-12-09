import { type CSSProperties, type ClassList, type PropsOf, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <div
      class={["mx-2 h-px bg-sidebar-border", className]}
      role="separator"
      style={style}
      {...attributes}
    />
  );
});
//# sourceMappingURL=SidebarSeparator.tsx.map
