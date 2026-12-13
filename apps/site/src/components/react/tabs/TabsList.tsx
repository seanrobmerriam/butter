import { cx } from "../_unframework/cx";
import { type TabsContext, TabsContextKey } from "./Tabs";
import { moveTabFocus } from "./keys";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface TabsListSlots {
  children?: ReactNode;
}

export type TabsListAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export default function TabsList({
  children,
  className,
  style,
  onKeyDown,
  ...attributes
}: TabsListSlots & TabsListAttributes) {
  const alone = useMemo((): TabsContext | undefined => undefined, []);
  const tabs = use(TabsContextKey) ?? refObject(alone);
  const vertical = useMemo(() => tabs.value?.orientation === "vertical", [tabs]);

  return (
    <div
      role="tablist"
      tabIndex={-1}
      aria-orientation={vertical ? "vertical" : "horizontal"}
      className={cx(
        "relative flex rounded-lg bg-muted p-1 text-muted-foreground gap-1",
        vertical ? "flex-col h-auto w-full" : "w-fit h-10 items-center justify-center",
        className,
      )}
      data-tabs-list="true"
      data-orientation={tabs.value?.orientation}
      onKeyDown={(event) => {
        if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key))
          event.preventDefault();
        moveTabFocus(event.currentTarget, event.key);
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
//# sourceMappingURL=TabsList.tsx.map
