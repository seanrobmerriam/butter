import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"h5">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <h5
      class={["font-medium text-foreground leading-none tracking-tight", className]}
      style={style}
      {...attributes}
    >
      <Slot />
    </h5>
  );
});
//# sourceMappingURL=AlertTitle.tsx.map
