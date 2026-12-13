import { cx } from "../_unframework/cx";
import { type TabsContext, TabsContextKey, TabsValueKey } from "./Tabs";
import { tabId } from "./url";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface TabsContentProps {
  value: string;
}

export interface TabsContentSlots {
  children?: JSX.Element;
}

export default function TabsContent(
  props: TabsContentProps &
    TabsContentSlots &
    Omit<ComponentProps<"div">, "value" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["value", "children", "class"]);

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
    <div
      role="tabpanel"
      id={tabs.value ? tabId(tabs.value.idBase, "panel", props.value) : undefined}
      aria-labelledby={tabs.value ? tabId(tabs.value.idBase, "trigger", props.value) : undefined}
      tabindex="0"
      data-tabs-content="true"
      data-value={props.value}
      data-state={active() ? "active" : "inactive"}
      class={cx(
        "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        active() ? null : "hidden",
        props.class,
      )}
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=TabsContent.tsx.map
