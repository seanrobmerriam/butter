import { cx } from "../_unframework/cx";
import { clickTarget } from "../lib/dom";
import { type ComponentProps, type JSX, Show, children, mergeProps, splitProps } from "solid-js";
import { Dynamic } from "solid-js/web";

export interface MenubarMegaItemProps {
  title: string;
  description?: string;
  /** Links the item, unless it's disabled. */
  href?: string;
  disabled?: boolean;
  variant?: "default" | "simple";
}

export interface MenubarMegaItemSlots {
  children?: JSX.Element;
  leftIcon?: JSX.Element;
}

export default function MenubarMegaItem(
  rawProps: MenubarMegaItemProps &
    MenubarMegaItemSlots &
    Omit<
      Omit<
        ComponentProps<"a"> & ComponentProps<"div">,
        keyof JSX.DOMAttributes<HTMLElementTagNameMap["a" | "div"]>
      > &
        JSX.DOMAttributes<HTMLElementTagNameMap["a" | "div"]>,
      | "title"
      | "description"
      | "href"
      | "disabled"
      | "variant"
      | "children"
      | "leftIcon"
      | "style"
      | "onKeyDown"
    > & {
      style?: JSX.CSSProperties;
      onKeyDown?: Extract<
        (Omit<
          ComponentProps<"a"> & ComponentProps<"div">,
          keyof JSX.DOMAttributes<HTMLElementTagNameMap["a" | "div"]>
        > &
          JSX.DOMAttributes<HTMLElementTagNameMap["a" | "div"]>)["onKeyDown"],
        (event: never) => void
      >;
    },
) {
  const props = mergeProps(
    { disabled: false, variant: "default" } satisfies Partial<MenubarMegaItemProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "title",
    "description",
    "href",
    "disabled",
    "variant",
    "children",
    "leftIcon",
    "ref",
    "class",
    "onKeyDown",
  ]);

  const leftIcon = children(() => props.leftIcon);
  return (
    <Dynamic
      component={props.href && !props.disabled ? "a" : "div"}
      href={
        (props.href && !props.disabled ? "a" : "div") === "a"
          ? props.href && !props.disabled
            ? props.href
            : undefined
          : undefined
      }
      role="menuitem"
      tabindex="-1"
      data-menu-item="true"
      data-menu-mega-item="true"
      data-disabled={props.disabled ? "" : undefined}
      class={cx(
        props.variant === "simple"
          ? "flex min-w-0 cursor-pointer select-none items-center gap-2.5 rounded-sm px-2 py-1.5 text-left outline-none transition-colors"
          : "flex min-w-0 cursor-pointer select-none flex-col gap-1 rounded-sm px-2 py-1.5 text-left outline-none transition-colors",
        "focus:bg-accent focus:text-accent-foreground hover:bg-accent/50",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0",
        props.class,
      )}
      onKeyDown={
        ((event) => {
          if (event.key === "Enter" || event.key === " ") event.preventDefault();
          if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
          props.onKeyDown?.(event);
        }) satisfies typeof props.onKeyDown
      }
      ref={(element: HTMLElementTagNameMap["a" | "div"]) => {
        if (typeof props.ref === "function") props.ref(element);
      }}
      {...others}
    >
      <Show when={leftIcon()}>
        <span
          class={cx(
            "inline-flex items-center justify-center text-foreground size-4 [&_svg]:size-4",
            props.variant === "simple" ? null : "mb-1",
          )}
        >
          {leftIcon()}
        </span>
      </Show>
      <span class={cx("min-w-0", props.variant === "simple" ? "flex-1" : null)}>
        <span class="block font-medium leading-none text-sm">{props.title}</span>
        <Show when={props.description}>
          {(description) => (
            <span class="mt-1 block text-sm leading-[1.45] text-muted-foreground">
              {description()}
            </span>
          )}
        </Show>
      </span>
      {props.children}
    </Dynamic>
  );
}
//# sourceMappingURL=MenubarMegaItem.tsx.map
