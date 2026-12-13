import { KeyedFor } from "../_unframework/KeyedFor";
import { type ComponentProps, type JSX, Show, createMemo, mergeProps, splitProps } from "solid-js";

export interface RatingProps {
  /** Rating value; fractions render partially filled stars (e.g. 4.5). */
  value: number;
  max?: number;
  /** Custom accessible label. Defaults to "Rated {value} out of {max}". */
  label?: string;
}

const starPath =
  "M12 2l2.917 6.256 6.855.834-5.056 4.702 1.325 6.774L12 17.207l-6.041 3.359 1.325-6.774-5.056-4.702 6.855-.834L12 2z";

export default function Rating(
  rawProps: RatingProps &
    Omit<ComponentProps<"div">, "value" | "max" | "label" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const props = mergeProps({ max: 5 } satisfies Partial<RatingProps>, rawProps);
  const [, others] = splitProps(props, ["value", "max", "label", "class"]);

  const clamped = createMemo(() => Math.max(0, Math.min(props.value, props.max)));
  const stars = createMemo(() =>
    Array.from({ length: props.max }, (_, index) => ({
      index,
      fill: Math.max(0, Math.min(1, clamped() - index)),
    })),
  );

  return (
    <div
      class={
        props.class
          ? `inline-flex items-center gap-0.5 [&_svg]:size-4 ${props.class}`
          : "inline-flex items-center gap-0.5 [&_svg]:size-4"
      }
      role="img"
      aria-label={props.label ?? `Rated ${clamped()} out of ${props.max}`}
      data-rating="true"
      {...others}
    >
      <KeyedFor each={stars()} by={(star) => star.index}>
        {(star) => (
          <span class="relative shrink-0">
            <svg
              class="text-muted-foreground/40"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d={starPath} />
            </svg>
            <Show when={star.value.fill > 0}>
              <span
                class="absolute inset-0 overflow-hidden"
                style={{ width: `${star.value.fill * 100}%` }}
              >
                <svg
                  class="text-primary"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d={starPath} />
                </svg>
              </span>
            </Show>
          </span>
        )}
      </KeyedFor>
    </div>
  );
}
//# sourceMappingURL=Rating.tsx.map
