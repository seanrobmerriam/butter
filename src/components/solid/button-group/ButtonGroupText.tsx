import { cx } from "../_unframework/cx";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";

export type ButtonGroupTextSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface ButtonGroupTextProps {
  size?: ButtonGroupTextSize;
}

export interface ButtonGroupTextSlots {
  children?: JSX.Element;
}

const sizeStyles: Record<ButtonGroupTextSize, string> = {
  xs: "h-7 px-2.5 text-xs",
  sm: "h-8 px-3 text-xs",
  default: "h-9 px-3 text-sm",
  lg: "h-10 px-4 text-base",
  xl: "h-11 px-5 text-lg",
};

export default function ButtonGroupText(
  rawProps: ButtonGroupTextProps &
    ButtonGroupTextSlots &
    Omit<ComponentProps<"span">, "size" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const props = mergeProps({ size: "default" } satisfies Partial<ButtonGroupTextProps>, rawProps);
  const [, others] = splitProps(props, ["size", "children", "class"]);

  return (
    <span
      class={cx(
        "inline-flex items-center justify-center font-medium text-muted-foreground bg-background border border-input rounded-md",
        sizeStyles[props.size],
        props.class,
      )}
      {...others}
    >
      {props.children}
    </span>
  );
}
//# sourceMappingURL=ButtonGroupText.tsx.map
