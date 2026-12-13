import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <div data-sidebar-menu-item="true" class={className} style={style} {...attributes}>
      <Slot />
    </div>
  );
});
//# sourceMappingURL=SidebarMenuItem.tsx.map
