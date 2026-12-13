import { type TabsContext, TabsContextKey, TabsValueKey } from "./Tabs";
import { tabId } from "./url";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export interface TabsTriggerProps {
  value: string;
  disabled?: boolean;
}

export default component$<
  TabsTriggerProps &
    Omit<PropsOf<"button">, "value" | "disabled" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ value, disabled = false, class: className, style, ...attributes }) => {
  const none = useComputed$(() => "");
  const selected = useContext(TabsValueKey, (provided?) =>
    provided === undefined ? none : provided,
  );
  const alone = useComputed$((): TabsContext | undefined => undefined);
  const tabs = useContext(TabsContextKey, (provided?) =>
    provided === undefined ? alone : provided,
  );
  const active = useComputed$(() => selected.value === value);

  return (
    <button
      type="button"
      role="tab"
      id={tabs.value ? tabId(tabs.value.idBase, "trigger", value) : undefined}
      aria-controls={tabs.value ? tabId(tabs.value.idBase, "panel", value) : undefined}
      aria-selected={active.value ? "true" : "false"}
      tabIndex={active.value ? 0 : -1}
      disabled={disabled}
      data-tabs-trigger="true"
      data-value={value}
      data-state={active.value ? "active" : "inactive"}
      data-orientation={tabs.value?.orientation}
      class={[
        "relative inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5",
        "text-sm font-medium text-muted-foreground ring-offset-background transition-all",
        "hover:text-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",
        tabs.value?.orientation === "vertical" ? "w-full justify-start" : null,
        className,
      ]}
      style={style}
      {...attributes}
    >
      <Slot />
    </button>
  );
});
//# sourceMappingURL=TabsTrigger.tsx.map
