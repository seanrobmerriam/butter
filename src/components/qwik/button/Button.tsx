import { type ButtonSize, type ButtonVariant, buttonClasses } from "./styles";
import {
  type CSSProperties,
  type ClassList,
  type JSXOutput,
  type PropsOf,
  type QRL,
  Slot,
  component$,
} from "@qwik.dev/core";

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconOnly?: boolean;
  pill?: boolean;
  href?: string;
  disabled?: boolean;
}

export interface ButtonSlots {
  leftIcon$?: QRL<() => JSXOutput>;
  rightIcon$?: QRL<() => JSXOutput>;
}

export default component$<
  ButtonProps &
    ButtonSlots &
    Omit<
      PropsOf<"a"> & PropsOf<"button">,
      | "variant"
      | "size"
      | "iconOnly"
      | "pill"
      | "href"
      | "disabled"
      | "leftIcon$"
      | "rightIcon$"
      | "class"
      | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    variant = "default",
    size = "default",
    iconOnly = false,
    pill = false,
    href,
    disabled = false,
    leftIcon$,
    rightIcon$,
    class: className,
    style,
    ...attributes
  }) => {
    const Tag = href ? "a" : "button";

    return (
      <>
        <Tag
          href={Tag === "a" ? href : undefined}
          type={href ? undefined : "button"}
          disabled={Tag === "button" ? (href ? undefined : disabled) : undefined}
          class={[buttonClasses(variant, size, iconOnly, pill), className]}
          style={style}
          {...attributes}
        >
          {leftIcon$?.()}
          <Slot />
          {rightIcon$?.()}
        </Tag>
      </>
    );
  },
);
//# sourceMappingURL=Button.tsx.map
