import { cx } from "../_unframework/cx";
import { MenubarActiveKey } from "./Menubar";
import { MenubarMenuIdKey } from "./MenubarMenu";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface MenubarTriggerSlots {
  children?: ReactNode;
}

export type MenubarTriggerAttributes = Omit<ComponentPropsWithRef<"button">, "children">;

export default function MenubarTrigger({
  children,
  className,
  style,
  ...attributes
}: MenubarTriggerSlots & MenubarTriggerAttributes) {
  const none = useMemo((): string | null => null, []);
  const active = use(MenubarActiveKey) ?? refObject(none);
  const menu = use(MenubarMenuIdKey) ?? "";
  const open = useMemo(() => active.value !== null && active.value === menu, [active, menu]);

  return (
    <button
      type="button"
      className={cx(
        "flex cursor-pointer select-none items-center rounded-sm px-3 py-1 text-sm font-medium outline-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
        className,
      )}
      data-menubar-trigger="true"
      data-menu-id={menu}
      data-state={open ? "open" : "closed"}
      aria-haspopup="menu"
      aria-expanded={open ? "true" : "false"}
      aria-controls={`${menu}-content`}
      style={style}
      {...attributes}
    >
      {children}
    </button>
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
//# sourceMappingURL=MenubarTrigger.tsx.map
