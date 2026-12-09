import { type ComponentProps, type JSX, createMemo, mergeProps, splitProps } from "solid-js";

export interface ProgressProps {
  value?: number;
  max?: number;
}

export default function Progress(
  rawProps: ProgressProps &
    Omit<ComponentProps<"div">, "value" | "max" | "style"> & { style?: JSX.CSSProperties },
) {
  const props = mergeProps({ value: 0, max: 100 } satisfies Partial<ProgressProps>, rawProps);
  const [, others] = splitProps(props, ["value", "max", "class"]);

  const percentage = createMemo(() => Math.min(Math.max((props.value / props.max) * 100, 0), 100));

  return (
    <div
      class={
        props.class
          ? `relative h-1 w-full overflow-hidden rounded-full bg-secondary ${props.class}`
          : "relative h-1 w-full overflow-hidden rounded-full bg-secondary"
      }
      role="progressbar"
      aria-valuenow={props.value}
      aria-valuemin="0"
      aria-valuemax={props.max}
      {...others}
    >
      <div
        class="h-full w-full flex-1 bg-primary transition-all"
        style={{ transform: `translateX(-${100 - percentage()}%)` }}
      />
    </div>
  );
}
//# sourceMappingURL=Progress.tsx.map
