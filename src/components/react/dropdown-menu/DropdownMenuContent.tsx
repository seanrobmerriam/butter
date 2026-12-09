import { cx } from "../_unframework/cx";
import { type FloatingAlign, floatingClasses } from "../lib/floating";
import { moveMenuFocus } from "../lib/menu";
import { contentBase } from "../lib/menu-styles";
import { DropdownMenuContentIdKey, DropdownMenuOpenKey } from "./DropdownMenu";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface DropdownMenuContentProps {
  align?: FloatingAlign;
  side?: "bottom" | "left" | "right";
}

export interface DropdownMenuContentSlots {
  children?: ReactNode;
}

export type DropdownMenuContentAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "align" | "side" | "children"
>;

export default function DropdownMenuContent({
  align = "end",
  side = "bottom",
  children,
  className,
  style,
  onKeyDown,
  ...attributes
}: DropdownMenuContentProps & DropdownMenuContentSlots & DropdownMenuContentAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(DropdownMenuOpenKey) ?? refObject(closed);
  const id = use(DropdownMenuContentIdKey);

  return (
    <div
      id={id}
      role="menu"
      tabIndex={-1}
      className={cx(
        contentBase,
        floatingClasses(side, align),
        "m-1",
        open.value ? null : "hidden",
        className,
      )}
      data-menu-content="true"
      data-side={side}
      data-align={align}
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
//# sourceMappingURL=DropdownMenuContent.tsx.map
