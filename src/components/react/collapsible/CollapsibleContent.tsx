import { cx } from "../_unframework/cx";
import { CollapsibleContentIdKey, CollapsibleOpenKey } from "./Collapsible";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface CollapsibleContentSlots {
  children?: ReactNode;
}

export type CollapsibleContentAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function CollapsibleContent({
  children,
  className,
  style,
  ...attributes
}: CollapsibleContentSlots & CollapsibleContentAttributes) {
  const closed = useMemo(() => false, []);
  const open = use(CollapsibleOpenKey) ?? refObject(closed);
  const id = use(CollapsibleContentIdKey);

  return (
    <div
      id={id}
      className={cx("overflow-hidden", open.value ? null : "hidden", className)}
      data-collapsible-content="true"
      data-state={open.value ? "open" : "closed"}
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
//# sourceMappingURL=CollapsibleContent.tsx.map
