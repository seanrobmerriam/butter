import { cx } from "../_unframework/cx";
import { moveMenuFocus } from "../lib/menu";
import { MenubarActiveKey } from "./Menubar";
import { MenubarMenuIdKey } from "./MenubarMenu";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export type MenubarContentAlign = "start" | "center" | "end";

export interface MenubarContentProps {
  align?: MenubarContentAlign;
  /** Pixels between the trigger and the menu. */
  sideOffset?: number;
  /** `mega` is a wide panel of MenubarMegaItems. */
  variant?: "default" | "mega";
}

export interface MenubarContentSlots {
  children?: ReactNode;
}

export type MenubarContentAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "align" | "sideOffset" | "variant" | "children"
>;

const alignClasses: Record<MenubarContentAlign, string> = {
  start: "left-0",
  center: "left-1/2 -translate-x-1/2",
  end: "right-0",
};

export default function MenubarContent({
  align = "start",
  sideOffset = 4,
  variant = "default",
  children,
  className,
  style,
  onKeyDown,
  ...attributes
}: MenubarContentProps & MenubarContentSlots & MenubarContentAttributes) {
  const none = useMemo((): string | null => null, []);
  const active = use(MenubarActiveKey) ?? refObject(none);
  const menu = use(MenubarMenuIdKey) ?? "";
  const open = useMemo(() => active.value !== null && active.value === menu, [active, menu]);

  return (
    <div
      id={`${menu}-content`}
      role="menu"
      tabIndex={-1}
      className={cx(
        "absolute top-full z-50 overflow-visible rounded-md border bg-popover p-1 text-popover-foreground shadow-md",
        variant === "mega" ? "min-w-[18rem]" : "min-w-48",
        alignClasses[align],
        open ? null : "hidden",
        className,
      )}
      style={{ marginTop: `${sideOffset}px`, ...style }}
      data-menu-content="true"
      data-menu-id={menu}
      data-menubar-variant={variant}
      data-state={open ? "open" : "closed"}
      onKeyDown={(event) => {
        if (
          event.key === "ArrowDown" ||
          event.key === "ArrowUp" ||
          event.key === "Home" ||
          event.key === "End"
        )
          event.preventDefault();
        moveMenuFocus(event.currentTarget, event.key, event.target);
        onKeyDown?.(event);
      }}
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
//# sourceMappingURL=MenubarContent.tsx.map
