import { moveMenuFocus } from "../lib/menu";
import { MenubarActiveKey } from "./Menubar";
import { MenubarMenuIdKey } from "./MenubarMenu";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  sync$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export type MenubarContentAlign = "start" | "center" | "end";

export interface MenubarContentProps {
  align?: MenubarContentAlign;
  /** Pixels between the trigger and the menu. */
  sideOffset?: number;
  /** `mega` is a wide panel of MenubarMegaItems. */
  variant?: "default" | "mega";
}

const alignClasses: Record<MenubarContentAlign, string> = {
  start: "left-0",
  center: "left-1/2 -translate-x-1/2",
  end: "right-0",
};

export default component$<
  MenubarContentProps &
    Omit<PropsOf<"div">, "align" | "sideOffset" | "variant" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(
  ({
    align = "start",
    sideOffset = 4,
    variant = "default",
    class: className,
    style,
    onKeyDown$,
    ...attributes
  }) => {
    const none = useComputed$((): string | null => null);
    const active = useContext(MenubarActiveKey, (provided?) =>
      provided === undefined ? none : provided,
    );
    const menu = useContext(MenubarMenuIdKey, (provided?) =>
      provided === undefined ? "" : provided,
    );
    const open = useComputed$(() => active.value !== null && active.value === menu);

    return (
      <div
        id={`${menu}-content`}
        role="menu"
        tabIndex={-1}
        class={[
          "absolute top-full z-50 overflow-visible rounded-md border bg-popover p-1 text-popover-foreground shadow-md",
          variant === "mega" ? "min-w-[18rem]" : "min-w-48",
          alignClasses[align],
          open.value ? null : "hidden",
          className,
        ]}
        style={{ marginTop: `${sideOffset}px`, ...style }}
        data-menu-content="true"
        data-menu-id={menu}
        data-menubar-variant={variant}
        data-state={open.value ? "open" : "closed"}
        onKeyDown$={[
          sync$((event: KeyboardEvent) => {
            if (
              event.key === "ArrowDown" ||
              event.key === "ArrowUp" ||
              event.key === "Home" ||
              event.key === "End"
            )
              event.preventDefault();
          }),
          $((event: KeyboardEvent, element: Element) => {
            moveMenuFocus(element, event.key, event.target);
          }),
          onKeyDown$,
        ]}
        {...attributes}
      >
        <Slot />
      </div>
    );
  },
);
//# sourceMappingURL=MenubarContent.tsx.map
