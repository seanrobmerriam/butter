import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import { type ButtonSize, type ButtonVariant, buttonClasses } from "./styles";
import {
  type ComponentPropsWithoutRef,
  type DOMAttributes,
  type ReactNode,
  type Ref,
  useMemo,
} from "react";

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconOnly?: boolean;
  pill?: boolean;
  href?: string;
  disabled?: boolean;
}

export interface ButtonSlots {
  children?: ReactNode;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export type ButtonAttributes = Omit<
  ComponentPropsWithoutRef<"a"> & ComponentPropsWithoutRef<"button">,
  | "variant"
  | "size"
  | "iconOnly"
  | "pill"
  | "href"
  | "disabled"
  | "children"
  | "leftIcon"
  | "rightIcon"
  | keyof DOMAttributes<HTMLAnchorElement | HTMLButtonElement>
> &
  Omit<
    DOMAttributes<HTMLAnchorElement | HTMLButtonElement>,
    "children" | "dangerouslySetInnerHTML"
  > & { ref?: Ref<HTMLAnchorElement | HTMLButtonElement> };

export default function Button({
  variant = "default",
  size = "default",
  iconOnly = false,
  pill = false,
  href,
  disabled = false,
  children,
  leftIcon,
  rightIcon,
  className,
  style,
  ref,
  ...attributes
}: ButtonProps & ButtonSlots & ButtonAttributes) {
  const rootRef = useMemo(() => mergeRefs(ref), [ref]);

  const Tag = href ? "a" : "button";

  return (
    <Tag
      href={Tag === "a" ? href : undefined}
      type={href ? undefined : "button"}
      disabled={Tag === "button" ? (href ? undefined : disabled) : undefined}
      className={cx(buttonClasses(variant, size, iconOnly, pill), className)}
      style={style}
      ref={rootRef}
      {...attributes}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </Tag>
  );
}
//# sourceMappingURL=Button.tsx.map
