import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";

export interface AspectRatioProps {
  /** Width divided by height (default 16 / 9). */
  ratio?: number;
}

export interface AspectRatioSlots {
  children?: JSX.Element;
}

export default function AspectRatio(
  rawProps: AspectRatioProps &
    AspectRatioSlots &
    Omit<ComponentProps<"div">, "ratio" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const props = mergeProps(
    { ratio: 1.7777777777777777 } satisfies Partial<AspectRatioProps>,
    rawProps,
  );
  const [, others] = splitProps(props, ["ratio", "children", "class", "style"]);

  return (
    <div
      class={props.class ? `relative w-full ${props.class}` : "relative w-full"}
      style={{ ...{ "padding-bottom": `${100 / props.ratio}%` }, ...props.style }}
      {...others}
    >
      <div class="absolute inset-0">{props.children}</div>
    </div>
  );
}
//# sourceMappingURL=AspectRatio.tsx.map
