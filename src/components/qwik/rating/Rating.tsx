import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  component$,
  useComputed$,
} from "@qwik.dev/core";

export interface RatingProps {
  /** Rating value; fractions render partially filled stars (e.g. 4.5). */
  value: number;
  max?: number;
  /** Custom accessible label. Defaults to "Rated {value} out of {max}". */
  label?: string;
}

const starPath =
  "M12 2l2.917 6.256 6.855.834-5.056 4.702 1.325 6.774L12 17.207l-6.041 3.359 1.325-6.774-5.056-4.702 6.855-.834L12 2z";

export default component$<
  RatingProps &
    Omit<PropsOf<"div">, "value" | "max" | "label" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ value, max = 5, label, class: className, style, ...attributes }) => {
  const clamped = useComputed$(() => Math.max(0, Math.min(value, max)));
  const stars = useComputed$(() =>
    Array.from({ length: max }, (_, index) => ({
      index,
      fill: Math.max(0, Math.min(1, clamped.value - index)),
    })),
  );

  return (
    <div
      class={["inline-flex items-center gap-0.5 [&_svg]:size-4", className]}
      role="img"
      aria-label={label ?? `Rated ${clamped.value} out of ${max}`}
      data-rating="true"
      style={style}
      {...attributes}
    >
      {stars.value.map((star) => (
        <span key={star.index} class="relative shrink-0">
          <svg
            class="text-muted-foreground/40"
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d={starPath} />
          </svg>
          {star.fill > 0 ? (
            <span class="absolute inset-0 overflow-hidden" style={{ width: `${star.fill * 100}%` }}>
              <svg class="text-primary" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                <path d={starPath} />
              </svg>
            </span>
          ) : null}
        </span>
      ))}
    </div>
  );
});
//# sourceMappingURL=Rating.tsx.map
