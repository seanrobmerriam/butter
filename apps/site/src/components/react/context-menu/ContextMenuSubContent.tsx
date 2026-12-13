import { cx } from "../_unframework/cx";
import { moveMenuFocus } from "../lib/menu";
import { subContentBase } from "../lib/menu-styles";
import { ContextMenuSubContentIdKey, ContextMenuSubOpenKey } from "./ContextMenuSub";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface ContextMenuSubContentSlots {
  children?: ReactNode;
}

export type ContextMenuSubContentAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function ContextMenuSubContent({
  children,
  className,
  style,
  onKeyDown,
  ...attributes
}: ContextMenuSubContentSlots & ContextMenuSubContentAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(ContextMenuSubOpenKey) ?? refObject(closed);
  const id = use(ContextMenuSubContentIdKey);

  return (
    <div
      id={id}
      role="menu"
      tabIndex={-1}
      data-menu-sub-content="true"
      data-state={open.value ? "open" : "closed"}
      className={cx(subContentBase, open.value ? null : "hidden", className)}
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
//# sourceMappingURL=ContextMenuSubContent.tsx.map
