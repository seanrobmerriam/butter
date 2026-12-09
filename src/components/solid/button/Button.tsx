import { cx } from "../_unframework/cx";
import { type ButtonSize, type ButtonVariant, buttonClasses } from "./styles";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";
import { Dynamic } from "solid-js/web";

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconOnly?: boolean;
  pill?: boolean;
  href?: string;
  disabled?: boolean;
}

export interface ButtonSlots {
  children?: JSX.Element;
  leftIcon?: JSX.Element;
  rightIcon?: JSX.Element;
}

export default function Button(
  rawProps: ButtonProps &
    ButtonSlots &
    Omit<
      Omit<
        ComponentProps<"a"> & ComponentProps<"button">,
        keyof JSX.DOMAttributes<HTMLElementTagNameMap["a" | "button"]>
      > &
        JSX.DOMAttributes<HTMLElementTagNameMap["a" | "button"]>,
      | "variant"
      | "size"
      | "iconOnly"
      | "pill"
      | "href"
      | "disabled"
      | "children"
      | "leftIcon"
      | "rightIcon"
      | "style"
    > & { style?: JSX.CSSProperties },
) {
  const props = mergeProps(
    {
      variant: "default",
      size: "default",
      iconOnly: false,
      pill: false,
      disabled: false,
    } satisfies Partial<ButtonProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "variant",
    "size",
    "iconOnly",
    "pill",
    "href",
    "disabled",
    "children",
    "leftIcon",
    "rightIcon",
    "ref",
    "class",
  ]);

  return (
    <Dynamic
      component={props.href ? "a" : "button"}
      href={(props.href ? "a" : "button") === "a" ? props.href : undefined}
      type={props.href ? undefined : "button"}
      disabled={
        (props.href ? "a" : "button") === "button"
          ? props.href
            ? undefined
            : props.disabled
          : undefined
      }
      class={cx(buttonClasses(props.variant, props.size, props.iconOnly, props.pill), props.class)}
      ref={(element: HTMLElementTagNameMap["a" | "button"]) => {
        if (typeof props.ref === "function") props.ref(element);
      }}
      {...others}
    >
      {props.leftIcon}
      {props.children}
      {props.rightIcon}
    </Dynamic>
  );
}
//# sourceMappingURL=Button.tsx.map
