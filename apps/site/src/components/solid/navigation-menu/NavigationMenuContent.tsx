import { cx } from "../_unframework/cx";
import { NavigationMenuActiveKey } from "./NavigationMenu";
import { NavigationMenuItemIdKey } from "./NavigationMenuItem";
import {
  type ComponentProps,
  type JSX,
  createMemo,
  mergeProps,
  splitProps,
  useContext,
} from "solid-js";

export type NavigationMenuContentAlign = "start" | "center" | "end";

export interface NavigationMenuContentProps {
  align?: NavigationMenuContentAlign;
}

export interface NavigationMenuContentSlots {
  children?: JSX.Element;
}

const alignClasses: Record<NavigationMenuContentAlign, string> = {
  start: "left-0",
  center: "left-1/2 -translate-x-1/2",
  end: "right-0",
};

export default function NavigationMenuContent(
  rawProps: NavigationMenuContentProps &
    NavigationMenuContentSlots &
    Omit<ComponentProps<"div">, "align" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const props = mergeProps(
    { align: "start" } satisfies Partial<NavigationMenuContentProps>,
    rawProps,
  );
  const [, others] = splitProps(props, ["align", "children", "class"]);

  const none = createMemo((): string | null => null);
  const active = useContext(NavigationMenuActiveKey) ?? {
    get value() {
      return none();
    },
  };
  const item = useContext(NavigationMenuItemIdKey) ?? "";
  const open = createMemo(() => active.value !== null && active.value === item);

  return (
    <div
      id={`${item}-content`}
      class={cx(
        "absolute top-full z-50 mt-1.5 w-max rounded-md border bg-popover p-2 text-popover-foreground shadow-md",
        alignClasses[props.align],
        open() ? null : "hidden",
        props.class,
      )}
      data-navigation-menu-content="true"
      data-state={open() ? "open" : "closed"}
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=NavigationMenuContent.tsx.map
