import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"span">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <span
      class={["font-normal text-foreground", className]}
      role="link"
      aria-disabled="true"
      aria-current="page"
      style={style}
      {...attributes}
    >
      <Slot />
    </span>
  );
});
//# sourceMappingURL=BreadcrumbPage.tsx.map
