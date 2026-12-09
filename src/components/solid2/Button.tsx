import { cx } from "./_unframework/cx";
import { type ComponentProps, Dynamic, type JSX } from "@solidjs/web";
import { merge, omit } from "solid-js";

export type ButtonVariant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link"
  | "success"
  | "warning"
  | "info";

export type ButtonSize = "xs" | "sm" | "default" | "lg" | "xl";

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

const baseStyles =
  "inline-flex items-center justify-center whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cursor-pointer";
const variantStyles: Record<ButtonVariant, string> = {
  default: "bg-primary text-primary-foreground hover:bg-primary/90",
  destructive: "bg-destructive/10 text-destructive-foreground hover:bg-destructive/20",
  outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  ghost: "hover:bg-accent hover:text-accent-foreground",
  link: "text-primary underline-offset-4 hover:underline",
  success: "bg-success/10 text-success-foreground hover:bg-success/20",
  warning: "bg-warning/10 text-warning-foreground hover:bg-warning/20",
  info: "bg-info/10 text-info-foreground hover:bg-info/20",
};
const sizeStyles: Record<ButtonSize, string> = {
  xs: "h-7 px-2.5 gap-1.5 text-xs [&_svg]:size-3",
  sm: "h-8 px-3 gap-1.5 text-xs [&_svg]:size-3.5",
  default: "h-9 px-4 gap-2 text-sm [&_svg]:size-4",
  lg: "h-10 px-6 gap-2.5 text-base [&_svg]:size-5",
  xl: "h-11 px-8 gap-3 text-lg [&_svg]:size-5",
};
const iconOnlySizeStyles: Record<ButtonSize, string> = {
  xs: "size-7 text-xs [&_svg]:size-3",
  sm: "size-8 text-xs [&_svg]:size-3.5",
  default: "size-9 text-sm [&_svg]:size-4",
  lg: "size-10 text-base [&_svg]:size-5",
  xl: "size-11 text-lg [&_svg]:size-5",
};
const radiusStyles: Record<ButtonSize, string> = {
  xs: "rounded-sm",
  sm: "rounded-md",
  default: "rounded-md",
  lg: "rounded-md",
  xl: "rounded-lg",
};

export default function Button(
  rawProps: ButtonProps &
    ButtonSlots &
    Omit<
      Omit<
        ComponentProps<"a"> & ComponentProps<"button">,
        keyof JSX.ElementAttributes<HTMLElementTagNameMap["a" | "button"]>
      > &
        JSX.ElementAttributes<HTMLElementTagNameMap["a" | "button"]>,
      | "variant"
      | "size"
      | "iconOnly"
      | "pill"
      | "href"
      | "disabled"
      | "children"
      | "leftIcon"
      | "rightIcon"
      | "class"
      | "style"
    > & { class?: string; style?: JSX.CSSProperties },
) {
  const props = merge(rawProps, {
    get variant() {
      return rawProps.variant === undefined ? "default" : rawProps.variant;
    },
    get size() {
      return rawProps.size === undefined ? "default" : rawProps.size;
    },
    get iconOnly() {
      return rawProps.iconOnly === undefined ? false : rawProps.iconOnly;
    },
    get pill() {
      return rawProps.pill === undefined ? false : rawProps.pill;
    },
    get disabled() {
      return rawProps.disabled === undefined ? false : rawProps.disabled;
    },
  });
  const others = omit(
    props,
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
  );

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
      class={cx(
        baseStyles,
        variantStyles[props.variant],
        props.iconOnly ? iconOnlySizeStyles[props.size] : sizeStyles[props.size],
        props.pill ? "rounded-full" : radiusStyles[props.size],
        props.class,
      )}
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
