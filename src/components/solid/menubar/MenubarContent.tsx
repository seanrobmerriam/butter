import { cx } from "../_unframework/cx";
import { moveMenuFocus } from "../lib/menu";
import { MenubarActiveKey } from "./Menubar";
import { MenubarMenuIdKey } from "./MenubarMenu";
import {
  type ComponentProps,
  type JSX,
  createMemo,
  mergeProps,
  splitProps,
  useContext,
} from "solid-js";

export type MenubarContentAlign = "start" | "center" | "end";

export interface MenubarContentProps {
  align?: MenubarContentAlign;
  /** Pixels between the trigger and the menu. */
  sideOffset?: number;
  /** `mega` is a wide panel of MenubarMegaItems. */
  variant?: "default" | "mega";
}

export interface MenubarContentSlots {
  children?: JSX.Element;
}

const alignClasses: Record<MenubarContentAlign, string> = {
  start: "left-0",
  center: "left-1/2 -translate-x-1/2",
  end: "right-0",
};

export default function MenubarContent(
  rawProps: MenubarContentProps &
    MenubarContentSlots &
    Omit<
      ComponentProps<"div">,
      "align" | "sideOffset" | "variant" | "children" | "style" | "onKeyDown"
    > & {
      style?: JSX.CSSProperties;
      onKeyDown?: Extract<ComponentProps<"div">["onKeyDown"], (event: never) => void>;
    },
) {
  const props = mergeProps(
    { align: "start", sideOffset: 4, variant: "default" } satisfies Partial<MenubarContentProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "align",
    "sideOffset",
    "variant",
    "children",
    "class",
    "style",
    "onKeyDown",
  ]);

  const none = createMemo((): string | null => null);
  const active = useContext(MenubarActiveKey) ?? {
    get value() {
      return none();
    },
  };
  const menu = useContext(MenubarMenuIdKey) ?? "";
  const open = createMemo(() => active.value !== null && active.value === menu);

  return (
    <div
      id={`${menu}-content`}
      role="menu"
      tabindex="-1"
      class={cx(
        "absolute top-full z-50 overflow-visible rounded-md border bg-popover p-1 text-popover-foreground shadow-md",
        props.variant === "mega" ? "min-w-[18rem]" : "min-w-48",
        alignClasses[props.align],
        open() ? null : "hidden",
        props.class,
      )}
      style={{ ...{ "margin-top": `${props.sideOffset}px` }, ...props.style }}
      data-menu-content="true"
      data-menu-id={menu}
      data-menubar-variant={props.variant}
      data-state={open() ? "open" : "closed"}
      onKeyDown={(event) => {
        if (
          event.key === "ArrowDown" ||
          event.key === "ArrowUp" ||
          event.key === "Home" ||
          event.key === "End"
        )
          event.preventDefault();
        moveMenuFocus(event.currentTarget, event.key, event.target);
        props.onKeyDown?.(event);
      }}
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=MenubarContent.tsx.map
