import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      class={["min-w-0 shrink-0 grow-0 basis-[var(--carousel-slide)] snap-start", className]}
      data-carousel-item="true"
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=CarouselItem.tsx.map
