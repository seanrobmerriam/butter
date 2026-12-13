import { NavigationMenuActiveKey } from "./NavigationMenu";
import { NavigationMenuItemIdKey } from "./NavigationMenuItem";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export type NavigationMenuContentAlign = "start" | "center" | "end";

export interface NavigationMenuContentProps {
  align?: NavigationMenuContentAlign;
}

const alignClasses: Record<NavigationMenuContentAlign, string> = {
  start: "left-0",
  center: "left-1/2 -translate-x-1/2",
  end: "right-0",
};

export default component$<
  NavigationMenuContentProps &
    Omit<PropsOf<"div">, "align" | "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ align = "start", class: className, style, ...attributes }) => {
  const none = useComputed$((): string | null => null);
  const active = useContext(NavigationMenuActiveKey, (provided?) =>
    provided === undefined ? none : provided,
  );
  const item = useContext(NavigationMenuItemIdKey, (provided?) =>
    provided === undefined ? "" : provided,
  );
  const open = useComputed$(() => active.value !== null && active.value === item);

  return (
    <div
      id={`${item}-content`}
      class={[
        "absolute top-full z-50 mt-1.5 w-max rounded-md border bg-popover p-2 text-popover-foreground shadow-md",
        alignClasses[align],
        open.value ? null : "hidden",
        className,
      ]}
      data-navigation-menu-content="true"
      data-state={open.value ? "open" : "closed"}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=NavigationMenuContent.tsx.map
