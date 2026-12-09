import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"span">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <span
      class={["cursor-pointer", className]}
      data-hover-card-trigger="true"
      style={style}
      {...attributes}
    >
      <Slot />
    </span>
  );
});
//# sourceMappingURL=HoverCardTrigger.tsx.map
