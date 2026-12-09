import { cx } from "../_unframework/cx";
import { NavigationMenuActiveKey } from "./NavigationMenu";
import { NavigationMenuItemIdKey } from "./NavigationMenuItem";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export type NavigationMenuContentAlign = "start" | "center" | "end";

export interface NavigationMenuContentProps {
  align?: NavigationMenuContentAlign;
}

export interface NavigationMenuContentSlots {
  children?: ReactNode;
}

export type NavigationMenuContentAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "align" | "children"
>;

const alignClasses: Record<NavigationMenuContentAlign, string> = {
  start: "left-0",
  center: "left-1/2 -translate-x-1/2",
  end: "right-0",
};

export default function NavigationMenuContent({
  align = "start",
  children,
  className,
  style,
  ...attributes
}: NavigationMenuContentProps & NavigationMenuContentSlots & NavigationMenuContentAttributes) {
  const none = useMemo((): string | null => null, []);
  const active = use(NavigationMenuActiveKey) ?? refObject(none);
  const item = use(NavigationMenuItemIdKey) ?? "";
  const open = useMemo(() => active.value !== null && active.value === item, [active, item]);

  return (
    <div
      id={`${item}-content`}
      className={cx(
        "absolute top-full z-50 mt-1.5 w-max rounded-md border bg-popover p-2 text-popover-foreground shadow-md",
        alignClasses[align],
        open ? null : "hidden",
        className,
      )}
      data-navigation-menu-content="true"
      data-state={open ? "open" : "closed"}
      style={style}
      {...attributes}
    >
      {children}
    </div>
  );
}

/** A provided ref as its consumers read it: a `value` getter over the state. */
function refObject<T>(value: T): { readonly value: T } {
  return {
    get value() {
      return value;
    },
  };
}
//# sourceMappingURL=NavigationMenuContent.tsx.map
