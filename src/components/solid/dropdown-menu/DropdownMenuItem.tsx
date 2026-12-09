import { cx } from "../_unframework/cx";
import { destructiveItem, itemBase } from "../lib/menu-styles";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";
import { Dynamic } from "solid-js/web";

export interface DropdownMenuItemProps {
  /** Renders the item as a link. */
  href?: string;
  disabled?: boolean;
  destructive?: boolean;
  /** Indents the item to line up with checkbox and radio items. */
  inset?: boolean;
}

export interface DropdownMenuItemSlots {
  children?: JSX.Element;
}

export default function DropdownMenuItem(
  rawProps: DropdownMenuItemProps &
    DropdownMenuItemSlots &
    Omit<
      Omit<
        ComponentProps<"a"> & ComponentProps<"button">,
        keyof JSX.DOMAttributes<HTMLElementTagNameMap["a" | "button"]>
      > &
        JSX.DOMAttributes<HTMLElementTagNameMap["a" | "button"]>,
      "href" | "disabled" | "destructive" | "inset" | "children" | "style"
    > & { style?: JSX.CSSProperties },
) {
  const props = mergeProps(
    { disabled: false, destructive: false, inset: false } satisfies Partial<DropdownMenuItemProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "href",
    "disabled",
    "destructive",
    "inset",
    "children",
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
      aria-disabled={props.href && props.disabled ? "true" : undefined}
      role="menuitem"
      tabindex="-1"
      data-menu-item="true"
      data-disabled={props.disabled ? "" : undefined}
      class={cx(
        itemBase,
        props.destructive ? destructiveItem : null,
        props.inset ? "pl-8" : null,
        props.class,
      )}
      ref={(element: HTMLElementTagNameMap["a" | "button"]) => {
        if (typeof props.ref === "function") props.ref(element);
      }}
      {...others}
    >
      {props.children}
    </Dynamic>
  );
}
//# sourceMappingURL=DropdownMenuItem.tsx.map
