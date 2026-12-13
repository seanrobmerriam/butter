import { cx } from "../_unframework/cx";
import { type TabsContext, TabsContextKey, TabsValueKey } from "./Tabs";
import { tabId } from "./url";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface TabsContentProps {
  value: string;
}

export interface TabsContentSlots {
  children?: ReactNode;
}

export type TabsContentAttributes = Omit<ComponentPropsWithRef<"div">, "value" | "children">;

export default function TabsContent({
  value,
  children,
  className,
  style,
  ...attributes
}: TabsContentProps & TabsContentSlots & TabsContentAttributes) {
  const none = useMemo(() => "", []);
  const selected = use(TabsValueKey) ?? refObject(none);
  const alone = useMemo((): TabsContext | undefined => undefined, []);
  const tabs = use(TabsContextKey) ?? refObject(alone);
  const active = useMemo(() => selected.value === value, [selected, value]);

  return (
    <div
      role="tabpanel"
      id={tabs.value ? tabId(tabs.value.idBase, "panel", value) : undefined}
      aria-labelledby={tabs.value ? tabId(tabs.value.idBase, "trigger", value) : undefined}
      tabIndex={0}
      data-tabs-content="true"
      data-value={value}
      data-state={active ? "active" : "inactive"}
      className={cx(
        "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        active ? null : "hidden",
        className,
      )}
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
//# sourceMappingURL=TabsContent.tsx.map
