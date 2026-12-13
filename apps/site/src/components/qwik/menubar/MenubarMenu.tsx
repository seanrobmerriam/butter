import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  createContextId,
  useContextProvider,
  useId,
} from "@qwik.dev/core";

export const MenubarMenuIdKey = createContextId<string>("astroaccess.menubar.menu-id");

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  const id = "uf-id-" + useId();

  useContextProvider(MenubarMenuIdKey, id);

  return (
    <div
      class={["relative", className]}
      data-menubar-menu="true"
      data-menu-id={id}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=MenubarMenu.tsx.map
