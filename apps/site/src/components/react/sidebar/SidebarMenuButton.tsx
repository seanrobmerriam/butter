import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import {
  type ComponentPropsWithoutRef,
  type DOMAttributes,
  type ReactNode,
  type Ref,
  useMemo,
} from "react";

export interface SidebarMenuButtonProps {
  /** Renders the button as a link. */
  href?: string;
  isActive?: boolean;
  type?: "button" | "submit" | "reset";
}

export interface SidebarMenuButtonSlots {
  children?: ReactNode;
}

export type SidebarMenuButtonAttributes = Omit<
  ComponentPropsWithoutRef<"a"> & ComponentPropsWithoutRef<"button">,
  | "href"
  | "isActive"
  | "type"
  | "children"
  | keyof DOMAttributes<HTMLAnchorElement | HTMLButtonElement>
> &
  Omit<
    DOMAttributes<HTMLAnchorElement | HTMLButtonElement>,
    "children" | "dangerouslySetInnerHTML"
  > & { ref?: Ref<HTMLAnchorElement | HTMLButtonElement> };

export default function SidebarMenuButton({
  href,
  isActive = false,
  type = "button",
  children,
  className,
  style,
  ref,
  ...attributes
}: SidebarMenuButtonProps & SidebarMenuButtonSlots & SidebarMenuButtonAttributes) {
  const rootRef = useMemo(() => mergeRefs(ref), [ref]);

  const Tag = href ? "a" : "button";

  return (
    <Tag
      href={Tag === "a" ? href : undefined}
      type={href ? undefined : type}
      className={cx(
        "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium outline-none transition-colors",
        "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        "focus-visible:ring-2 focus-visible:ring-sidebar-ring",
        isActive ? "bg-sidebar-accent text-sidebar-accent-foreground" : null,
        "[&_svg]:size-4 [&_svg]:shrink-0",
        className,
      )}
      data-sidebar-menu-button="true"
      data-active={isActive ? "true" : undefined}
      aria-current={isActive && href ? "page" : undefined}
      style={style}
      ref={rootRef}
      {...attributes}
    >
      {children}
    </Tag>
  );
}
//# sourceMappingURL=SidebarMenuButton.tsx.map
