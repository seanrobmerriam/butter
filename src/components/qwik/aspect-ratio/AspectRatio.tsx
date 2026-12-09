import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export interface AspectRatioProps {
  /** Width divided by height (default 16 / 9). */
  ratio?: number;
}

export default component$<
  AspectRatioProps &
    Omit<PropsOf<"div">, "ratio" | "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ ratio = 1.7777777777777777, class: className, style, ...attributes }) => {
  return (
    <div
      class={["relative w-full", className]}
      style={{ paddingBottom: `${100 / ratio}%`, ...style }}
      {...attributes}
    >
      <div class="absolute inset-0">
        <Slot />
      </div>
    </div>
  );
});
//# sourceMappingURL=AspectRatio.tsx.map
