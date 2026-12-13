import { cx } from "../_unframework/cx";
import { type TabsContext, TabsContextKey, TabsValueKey } from "./Tabs";
import { tabId } from "./url";
import {
  type ComponentProps,
  type JSX,
  createMemo,
  mergeProps,
  splitProps,
  useContext,
} from "solid-js";

export interface TabsTriggerProps {
  value: string;
  disabled?: boolean;
}

export interface TabsTriggerSlots {
  children?: JSX.Element;
}

export default function TabsTrigger(
  rawProps: TabsTriggerProps &
    TabsTriggerSlots &
    Omit<ComponentProps<"button">, "value" | "disabled" | "children" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const props = mergeProps({ disabled: false } satisfies Partial<TabsTriggerProps>, rawProps);
  const [, others] = splitProps(props, ["value", "disabled", "children", "class"]);

  const none = createMemo(() => "");
  const selected = useContext(TabsValueKey) ?? {
    get value() {
      return none();
    },
  };
  const alone = createMemo((): TabsContext | undefined => undefined);
  const tabs = useContext(TabsContextKey) ?? {
    get value() {
      return alone();
    },
  };
  const active = createMemo(() => selected.value === props.value);

  return (
    <button
      type="button"
      role="tab"
      id={tabs.value ? tabId(tabs.value.idBase, "trigger", props.value) : undefined}
      aria-controls={tabs.value ? tabId(tabs.value.idBase, "panel", props.value) : undefined}
      aria-selected={active() ? "true" : "false"}
      tabindex={active() ? 0 : -1}
      disabled={props.disabled}
      data-tabs-trigger="true"
      data-value={props.value}
      data-state={active() ? "active" : "inactive"}
      data-orientation={tabs.value?.orientation}
      class={cx(
        "relative inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5",
        "text-sm font-medium text-muted-foreground ring-offset-background transition-all",
        "hover:text-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",
        tabs.value?.orientation === "vertical" ? "w-full justify-start" : null,
        props.class,
      )}
      {...others}
    >
      {props.children}
    </button>
  );
}
//# sourceMappingURL=TabsTrigger.tsx.map
