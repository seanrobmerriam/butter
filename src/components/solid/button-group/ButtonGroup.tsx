import { cx } from "../_unframework/cx";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";

export type ButtonGroupOrientation = "horizontal" | "vertical";

export interface ButtonGroupProps {
  orientation?: ButtonGroupOrientation;
}

export interface ButtonGroupSlots {
  children?: JSX.Element;
}

const orientationStyles: Record<ButtonGroupOrientation, string> = {
  horizontal: [
    "flex-row",
    "[&>*:not(:first-child):not(:last-child)]:rounded-none",
    "[&>*:first-child:not(:last-child)]:rounded-r-none",
    "[&>*:last-child:not(:first-child)]:rounded-l-none",
    "[&>*:not(:first-child)]:-ml-px",
  ].join(" "),
  vertical: [
    "flex-col",
    "[&>*:not(:first-child):not(:last-child)]:rounded-none",
    "[&>*:first-child:not(:last-child)]:rounded-b-none",
    "[&>*:last-child:not(:first-child)]:rounded-t-none",
    "[&>*:not(:first-child)]:-mt-px",
  ].join(" "),
};

export default function ButtonGroup(
  rawProps: ButtonGroupProps &
    ButtonGroupSlots &
    Omit<ComponentProps<"div">, "orientation" | "children" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const props = mergeProps(
    { orientation: "horizontal" } satisfies Partial<ButtonGroupProps>,
    rawProps,
  );
  const [, others] = splitProps(props, ["orientation", "children", "class"]);

  return (
    <div
      role="group"
      class={cx("inline-flex", orientationStyles[props.orientation], props.class)}
      data-orientation={props.orientation}
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=ButtonGroup.tsx.map
