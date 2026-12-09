import { cx } from "../_unframework/cx";
import { moveMenuFocus } from "../lib/menu";
import { contentBase } from "../lib/menu-styles";
import {
  ContextMenuOpenKey,
  type ContextMenuPosition,
  ContextMenuPositionKey,
} from "./ContextMenu";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface ContextMenuContentSlots {
  children?: ReactNode;
}

export type ContextMenuContentAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function ContextMenuContent({
  children,
  className,
  style,
  onKeyDown,
  ...attributes
}: ContextMenuContentSlots & ContextMenuContentAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(ContextMenuOpenKey) ?? refObject(closed);
  const origin = useMemo((): ContextMenuPosition => ({ x: 0, y: 0 }), []);
  const position = use(ContextMenuPositionKey) ?? refObject(origin);

  return (
    <div
      role="menu"
      tabIndex={-1}
      className={cx(contentBase, "fixed", open.value ? null : "hidden", className)}
      style={{ left: `${position.value.x}px`, top: `${position.value.y}px`, ...style }}
      data-menu-content="true"
      data-state={open.value ? "open" : "closed"}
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
//# sourceMappingURL=ContextMenuContent.tsx.map
