import { cx } from "../_unframework/cx";
import { TabsContextKey } from "./Tabs";
import { moveTabFocus } from "./keys";
import { type ComponentPropsWithRef, type ReactNode, use, useState } from "react";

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
  const tabs = use(TabsContextKey);
  const [vertical] = useState(tabs?.orientation === "vertical");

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
      data-orientation={tabs?.orientation}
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
//# sourceMappingURL=TabsList.tsx.map
