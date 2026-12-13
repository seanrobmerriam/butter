import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import { destructiveItem, itemBase } from "../lib/menu-styles";
import {
  type ComponentPropsWithoutRef,
  type DOMAttributes,
  type ReactNode,
  type Ref,
  useMemo,
} from "react";

export interface DropdownMenuItemProps {
  /** Renders the item as a link. */
  href?: string;
  disabled?: boolean;
  destructive?: boolean;
  /** Indents the item to line up with checkbox and radio items. */
  inset?: boolean;
}

export interface DropdownMenuItemSlots {
  children?: ReactNode;
}

export type DropdownMenuItemAttributes = Omit<
  ComponentPropsWithoutRef<"a"> & ComponentPropsWithoutRef<"button">,
  | "href"
  | "disabled"
  | "destructive"
  | "inset"
  | "children"
  | keyof DOMAttributes<HTMLAnchorElement | HTMLButtonElement>
> &
  Omit<
    DOMAttributes<HTMLAnchorElement | HTMLButtonElement>,
    "children" | "dangerouslySetInnerHTML"
  > & { ref?: Ref<HTMLAnchorElement | HTMLButtonElement> };

export default function DropdownMenuItem({
  href,
  disabled = false,
  destructive = false,
  inset = false,
  children,
  className,
  style,
  ref,
  ...attributes
}: DropdownMenuItemProps & DropdownMenuItemSlots & DropdownMenuItemAttributes) {
  const rootRef = useMemo(() => mergeRefs(ref), [ref]);

  const Tag = href ? "a" : "button";

  return (
    <Tag
      href={Tag === "a" ? href : undefined}
      type={href ? undefined : "button"}
      disabled={Tag === "button" ? (href ? undefined : disabled) : undefined}
      aria-disabled={href && disabled ? "true" : undefined}
      role="menuitem"
      tabIndex={-1}
      data-menu-item="true"
      data-disabled={disabled ? "" : undefined}
      className={cx(
        itemBase,
        destructive ? destructiveItem : null,
        inset ? "pl-8" : null,
        className,
      )}
      style={style}
      ref={rootRef}
      {...attributes}
    >
      {children}
    </Tag>
  );
}
//# sourceMappingURL=DropdownMenuItem.tsx.map
