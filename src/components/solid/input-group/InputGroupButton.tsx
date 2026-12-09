import { cx } from "../_unframework/cx";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";

export type InputGroupButtonSize = "xs" | "sm";

export type InputGroupButtonVariant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link";

export interface InputGroupButtonProps {
  size?: InputGroupButtonSize;
  /** Square button sized for a single icon (matches Button's iconOnly). */
  iconOnly?: boolean;
  variant?: InputGroupButtonVariant;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
}

export interface InputGroupButtonSlots {
  children?: JSX.Element;
}

const sizeStyles: Record<InputGroupButtonSize, string> = {
  xs: "h-6 px-2 text-xs",
  sm: "h-7 px-2.5 text-xs",
};
const iconOnlySizeStyles: Record<InputGroupButtonSize, string> = { xs: "size-6", sm: "size-7" };
const variantStyles: Record<InputGroupButtonVariant, string> = {
  default: "bg-primary text-primary-foreground hover:bg-primary/90",
  destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
  outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  ghost: "hover:bg-accent hover:text-accent-foreground",
  link: "text-primary underline-offset-4 hover:underline",
};

export default function InputGroupButton(
  rawProps: InputGroupButtonProps &
    InputGroupButtonSlots &
    Omit<
      ComponentProps<"button">,
      "size" | "iconOnly" | "variant" | "disabled" | "type" | "children" | "style"
    > & { style?: JSX.CSSProperties },
) {
  const props = mergeProps(
    {
      size: "xs",
      iconOnly: false,
      variant: "ghost",
      disabled: false,
      type: "button",
    } satisfies Partial<InputGroupButtonProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "size",
    "iconOnly",
    "variant",
    "disabled",
    "type",
    "children",
    "class",
  ]);

  return (
    <button
      type={props.type}
      disabled={props.disabled}
      class={cx(
        "inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-md text-sm font-medium",
        "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        props.iconOnly ? iconOnlySizeStyles[props.size] : sizeStyles[props.size],
        variantStyles[props.variant],
        props.class,
      )}
      {...others}
    >
      {props.children}
    </button>
  );
}
//# sourceMappingURL=InputGroupButton.tsx.map
