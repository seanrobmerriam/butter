import { cx } from "../_unframework/cx";
import { type TabsContext, TabsContextKey, TabsValueKey } from "./Tabs";
import { tabId } from "./url";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface TabsTriggerProps {
  value: string;
  disabled?: boolean;
}

export interface TabsTriggerSlots {
  children?: ReactNode;
}

export type TabsTriggerAttributes = Omit<
  ComponentPropsWithRef<"button">,
  "value" | "disabled" | "children"
>;

export default function TabsTrigger({
  value,
  disabled = false,
  children,
  className,
  style,
  ...attributes
}: TabsTriggerProps & TabsTriggerSlots & TabsTriggerAttributes) {
  const none = useMemo(() => "", []);
  const selected = use(TabsValueKey) ?? refObject(none);
  const alone = useMemo((): TabsContext | undefined => undefined, []);
  const tabs = use(TabsContextKey) ?? refObject(alone);
  const active = useMemo(() => selected.value === value, [selected, value]);

  return (
    <button
      type="button"
      role="tab"
      id={tabs.value ? tabId(tabs.value.idBase, "trigger", value) : undefined}
      aria-controls={tabs.value ? tabId(tabs.value.idBase, "panel", value) : undefined}
      aria-selected={active ? "true" : "false"}
      tabIndex={active ? 0 : -1}
      disabled={disabled}
      data-tabs-trigger="true"
      data-value={value}
      data-state={active ? "active" : "inactive"}
      data-orientation={tabs.value?.orientation}
      className={cx(
        "relative inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5",
        "text-sm font-medium text-muted-foreground ring-offset-background transition-all",
        "hover:text-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",
        tabs.value?.orientation === "vertical" ? "w-full justify-start" : null,
        className,
      )}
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
//# sourceMappingURL=TabsTrigger.tsx.map
