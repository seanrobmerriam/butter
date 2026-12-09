import { TabsContextKey } from "./Tabs";
import { moveTabFocus } from "./keys";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  sync$,
  useContext,
} from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, onKeyDown$, ...attributes }) => {
  const tabs = useContext(TabsContextKey, (provided?) => provided);
  const vertical = tabs?.orientation === "vertical";

  return (
    <div
      role="tablist"
      tabIndex={-1}
      aria-orientation={vertical ? "vertical" : "horizontal"}
      class={[
        "relative flex rounded-lg bg-muted p-1 text-muted-foreground gap-1",
        vertical ? "flex-col h-auto w-full" : "w-fit h-10 items-center justify-center",
        className,
      ]}
      data-tabs-list="true"
      data-orientation={tabs?.orientation}
      onKeyDown$={[
        sync$((event: KeyboardEvent) => {
          if (
            ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)
          )
            event.preventDefault();
        }),
        $((event: KeyboardEvent, element: Element) => {
          moveTabFocus(element, event.key);
        }),
        onKeyDown$,
      ]}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=TabsList.tsx.map
