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

export const NavigationMenuItemIdKey = createContextId<string>(
  "astroaccess.navigation-menu.item-id",
);

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  const id = "uf-id-" + useId();

  useContextProvider(NavigationMenuItemIdKey, id);

  return (
    <div
      class={["relative", className]}
      data-navigation-menu-item="true"
      data-item-id={id}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=NavigationMenuItem.tsx.map
