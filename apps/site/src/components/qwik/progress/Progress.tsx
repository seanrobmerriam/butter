import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  component$,
  useComputed$,
} from "@qwik.dev/core";

export interface ProgressProps {
  value?: number;
  max?: number;
}

export default component$<
  ProgressProps &
    Omit<PropsOf<"div">, "value" | "max" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ value = 0, max = 100, class: className, style, ...attributes }) => {
  const percentage = useComputed$(() => Math.min(Math.max((value / max) * 100, 0), 100));

  return (
    <div
      class={["relative h-1 w-full overflow-hidden rounded-full bg-secondary", className]}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      style={style}
      {...attributes}
    >
      <div
        class="h-full w-full flex-1 bg-primary transition-all"
        style={{ transform: `translateX(-${100 - percentage.value}%)` }}
      />
    </div>
  );
});
//# sourceMappingURL=Progress.tsx.map
