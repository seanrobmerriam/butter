import { cx } from "../_unframework/cx";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";

export type ButtonGroupSeparatorOrientation = "horizontal" | "vertical";

export interface ButtonGroupSeparatorProps {
  orientation?: ButtonGroupSeparatorOrientation;
}

export default function ButtonGroupSeparator(
  rawProps: ButtonGroupSeparatorProps &
    Omit<ComponentProps<"div">, "orientation" | "style"> & { style?: JSX.CSSProperties },
) {
  const props = mergeProps(
    { orientation: "vertical" } satisfies Partial<ButtonGroupSeparatorProps>,
    rawProps,
  );
  const [, others] = splitProps(props, ["orientation", "class"]);

  return (
    <div
      role="separator"
      aria-orientation={props.orientation}
      class={cx(
        "bg-border self-stretch",
        props.orientation === "horizontal" ? "h-px w-full" : "w-px",
        props.class,
      )}
      {...others}
    />
  );
}
//# sourceMappingURL=ButtonGroupSeparator.tsx.map
