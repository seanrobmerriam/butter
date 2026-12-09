import { clickTarget } from "../lib/dom";
import {
  $,
  type CSSProperties,
  type ClassList,
  type JSXOutput,
  type PropsOf,
  type QRL,
  Slot,
  component$,
  sync$,
} from "@qwik.dev/core";

export interface MenubarMegaItemProps {
  title: string;
  description?: string;
  /** Links the item, unless it's disabled. */
  href?: string;
  disabled?: boolean;
  variant?: "default" | "simple";
}

export interface MenubarMegaItemSlots {
  leftIcon$?: QRL<() => JSXOutput>;
}

export default component$<
  MenubarMegaItemProps &
    MenubarMegaItemSlots &
    Omit<
      PropsOf<"a"> & PropsOf<"div">,
      "title" | "description" | "href" | "disabled" | "variant" | "leftIcon$" | "class" | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    title,
    description,
    href,
    disabled = false,
    variant = "default",
    leftIcon$,
    class: className,
    style,
    onKeyDown$,
    ...attributes
  }) => {
    const Tag = href && !disabled ? "a" : "div";

    return (
      <>
        {Tag === "a" ? (
          <a
            href={href && !disabled ? href : undefined}
            role="menuitem"
            tabIndex={-1}
            data-menu-item="true"
            data-menu-mega-item="true"
            data-disabled={disabled ? "" : undefined}
            class={[
              variant === "simple"
                ? "flex min-w-0 cursor-pointer select-none items-center gap-2.5 rounded-sm px-2 py-1.5 text-left outline-none transition-colors"
                : "flex min-w-0 cursor-pointer select-none flex-col gap-1 rounded-sm px-2 py-1.5 text-left outline-none transition-colors",
              "focus:bg-accent focus:text-accent-foreground hover:bg-accent/50",
              "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
              "[&_svg]:pointer-events-none [&_svg]:shrink-0",
              className,
            ]}
            onKeyDown$={[
              sync$((event: KeyboardEvent) => {
                if (event.key === "Enter" || event.key === " ") event.preventDefault();
              }),
              $((event: KeyboardEvent, element: Element) => {
                if (event.key === "Enter" || event.key === " ") clickTarget(element);
              }),
              onKeyDown$,
            ]}
            style={style}
            {...attributes}
          >
            <>
              {leftIcon$ ? (
                <span
                  class={[
                    "inline-flex items-center justify-center text-foreground size-4 [&_svg]:size-4",
                    variant === "simple" ? null : "mb-1",
                  ]}
                >
                  {leftIcon$?.()}
                </span>
              ) : null}
            </>
            <span class={["min-w-0", variant === "simple" ? "flex-1" : null]}>
              <span class="block font-medium leading-none text-sm">{title}</span>
              {description ? (
                <span class="mt-1 block text-sm leading-[1.45] text-muted-foreground">
                  {description}
                </span>
              ) : null}
            </span>
            <Slot />
          </a>
        ) : (
          <div
            role="menuitem"
            tabIndex={-1}
            data-menu-item="true"
            data-menu-mega-item="true"
            data-disabled={disabled ? "" : undefined}
            class={[
              variant === "simple"
                ? "flex min-w-0 cursor-pointer select-none items-center gap-2.5 rounded-sm px-2 py-1.5 text-left outline-none transition-colors"
                : "flex min-w-0 cursor-pointer select-none flex-col gap-1 rounded-sm px-2 py-1.5 text-left outline-none transition-colors",
              "focus:bg-accent focus:text-accent-foreground hover:bg-accent/50",
              "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
              "[&_svg]:pointer-events-none [&_svg]:shrink-0",
              className,
            ]}
            onKeyDown$={[
              sync$((event: KeyboardEvent) => {
                if (event.key === "Enter" || event.key === " ") event.preventDefault();
              }),
              $((event: KeyboardEvent, element: Element) => {
                if (event.key === "Enter" || event.key === " ") clickTarget(element);
              }),
              onKeyDown$,
            ]}
            style={style}
            {...attributes}
          >
            <>
              {leftIcon$ ? (
                <span
                  class={[
                    "inline-flex items-center justify-center text-foreground size-4 [&_svg]:size-4",
                    variant === "simple" ? null : "mb-1",
                  ]}
                >
                  {leftIcon$?.()}
                </span>
              ) : null}
            </>
            <span class={["min-w-0", variant === "simple" ? "flex-1" : null]}>
              <span class="block font-medium leading-none text-sm">{title}</span>
              {description ? (
                <span class="mt-1 block text-sm leading-[1.45] text-muted-foreground">
                  {description}
                </span>
              ) : null}
            </span>
            <Slot />
          </div>
        )}
      </>
    );
  },
);
//# sourceMappingURL=MenubarMegaItem.tsx.map
