import { cx } from "../_unframework/cx";
import type { ComponentPropsWithRef, ReactNode } from "react";

export type ButtonGroupTextSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface ButtonGroupTextProps {
  size?: ButtonGroupTextSize;
}

export interface ButtonGroupTextSlots {
  children?: ReactNode;
}

export type ButtonGroupTextAttributes = Omit<ComponentPropsWithRef<"span">, "size" | "children">;

const sizeStyles: Record<ButtonGroupTextSize, string> = {
  xs: "h-7 px-2.5 text-xs",
  sm: "h-8 px-3 text-xs",
  default: "h-9 px-3 text-sm",
  lg: "h-10 px-4 text-base",
  xl: "h-11 px-5 text-lg",
};

export default function ButtonGroupText({
  size = "default",
  children,
  className,
  style,
  ...attributes
}: ButtonGroupTextProps & ButtonGroupTextSlots & ButtonGroupTextAttributes) {
  return (
    <span
      className={cx(
        "inline-flex items-center justify-center font-medium text-muted-foreground bg-background border border-input rounded-md",
        sizeStyles[size],
        className,
      )}
      style={style}
      {...attributes}
    >
      {children}
    </span>
  );
}
//# sourceMappingURL=ButtonGroupText.tsx.map
