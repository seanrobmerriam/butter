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

export interface TabsContentProps {
  value: string;
}

export default component$<
  TabsContentProps &
    Omit<PropsOf<"div">, "value" | "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ value, class: className, style, ...attributes }) => {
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
    <div
      role="tabpanel"
      id={tabs.value ? tabId(tabs.value.idBase, "panel", value) : undefined}
      aria-labelledby={tabs.value ? tabId(tabs.value.idBase, "trigger", value) : undefined}
      tabIndex={0}
      data-tabs-content="true"
      data-value={value}
      data-state={active.value ? "active" : "inactive"}
      class={[
        "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        active.value ? null : "hidden",
        className,
      ]}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=TabsContent.tsx.map
