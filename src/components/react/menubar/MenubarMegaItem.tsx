import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import { clickTarget } from "../lib/dom";
import {
  type ComponentPropsWithoutRef,
  type DOMAttributes,
  type ReactNode,
  type Ref,
  useMemo,
} from "react";

export interface MenubarMegaItemProps {
  title: string;
  description?: string;
  /** Links the item, unless it's disabled. */
  href?: string;
  disabled?: boolean;
  variant?: "default" | "simple";
}

export interface MenubarMegaItemSlots {
  children?: ReactNode;
  leftIcon?: ReactNode;
}

export type MenubarMegaItemAttributes = Omit<
  ComponentPropsWithoutRef<"a"> & ComponentPropsWithoutRef<"div">,
  | "title"
  | "description"
  | "href"
  | "disabled"
  | "variant"
  | "children"
  | "leftIcon"
  | keyof DOMAttributes<HTMLAnchorElement | HTMLDivElement>
> &
  Omit<
    DOMAttributes<HTMLAnchorElement | HTMLDivElement>,
    "children" | "dangerouslySetInnerHTML"
  > & { ref?: Ref<HTMLAnchorElement | HTMLDivElement> };

export default function MenubarMegaItem({
  title,
  description,
  href,
  disabled = false,
  variant = "default",
  children,
  leftIcon,
  className,
  style,
  onKeyDown,
  ref,
  ...attributes
}: MenubarMegaItemProps & MenubarMegaItemSlots & MenubarMegaItemAttributes) {
  const rootRef = useMemo(() => mergeRefs(ref), [ref]);

  const Tag = href && !disabled ? "a" : "div";

  return (
    <Tag
      href={Tag === "a" ? (href && !disabled ? href : undefined) : undefined}
      role="menuitem"
      tabIndex={-1}
      data-menu-item="true"
      data-menu-mega-item="true"
      data-disabled={disabled ? "" : undefined}
      className={cx(
        variant === "simple"
          ? "flex min-w-0 cursor-pointer select-none items-center gap-2.5 rounded-sm px-2 py-1.5 text-left outline-none transition-colors"
          : "flex min-w-0 cursor-pointer select-none flex-col gap-1 rounded-sm px-2 py-1.5 text-left outline-none transition-colors",
        "focus:bg-accent focus:text-accent-foreground hover:bg-accent/50",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0",
        className,
      )}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") event.preventDefault();
        if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
        onKeyDown?.(event);
      }}
      style={style}
      ref={rootRef}
      {...attributes}
    >
      {leftIcon != null ? (
        <span
          className={cx(
            "inline-flex items-center justify-center text-foreground size-4 [&_svg]:size-4",
            variant === "simple" ? null : "mb-1",
          )}
        >
          {leftIcon}
        </span>
      ) : null}
      <span className={cx("min-w-0", variant === "simple" ? "flex-1" : null)}>
        <span className="block font-medium leading-none text-sm">{title}</span>
        {description ? (
          <span className="mt-1 block text-sm leading-[1.45] text-muted-foreground">
            {description}
          </span>
        ) : null}
      </span>
      {children}
    </Tag>
  );
}
//# sourceMappingURL=MenubarMegaItem.tsx.map
