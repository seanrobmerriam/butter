import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"p">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <p
      class={["text-sm text-muted-foreground", className]}
      data-timeline-description="true"
      style={style}
      {...attributes}
    >
      <Slot />
    </p>
  );
});
//# sourceMappingURL=TimelineDescription.tsx.map
