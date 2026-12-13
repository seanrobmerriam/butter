import { cx } from "../_unframework/cx";
import { type TabsContext, TabsContextKey } from "./Tabs";
import { moveTabFocus } from "./keys";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface TabsListSlots {
  children?: JSX.Element;
}

export default function TabsList(
  props: TabsListSlots &
    Omit<ComponentProps<"div">, "children" | "style" | "onKeyDown"> & {
      style?: JSX.CSSProperties;
      onKeyDown?: Extract<ComponentProps<"div">["onKeyDown"], (event: never) => void>;
    },
) {
  const [, others] = splitProps(props, ["children", "class", "onKeyDown"]);

  const alone = createMemo((): TabsContext | undefined => undefined);
  const tabs = useContext(TabsContextKey) ?? {
    get value() {
      return alone();
    },
  };
  const vertical = createMemo(() => tabs.value?.orientation === "vertical");

  return (
    <div
      role="tablist"
      tabindex="-1"
      aria-orientation={vertical() ? "vertical" : "horizontal"}
      class={cx(
        "relative flex rounded-lg bg-muted p-1 text-muted-foreground gap-1",
        vertical() ? "flex-col h-auto w-full" : "w-fit h-10 items-center justify-center",
        props.class,
      )}
      data-tabs-list="true"
      data-orientation={tabs.value?.orientation}
      onKeyDown={(event) => {
        if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key))
          event.preventDefault();
        moveTabFocus(event.currentTarget, event.key);
        props.onKeyDown?.(event);
      }}
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=TabsList.tsx.map
