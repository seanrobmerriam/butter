import { MenubarActiveKey } from "./Menubar";
import { MenubarMenuIdKey } from "./MenubarMenu";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface MenubarTriggerSlots {
  children?: JSX.Element;
}

export default function MenubarTrigger(
  props: MenubarTriggerSlots &
    Omit<ComponentProps<"button">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const none = createMemo((): string | null => null);
  const active = useContext(MenubarActiveKey) ?? {
    get value() {
      return none();
    },
  };
  const menu = useContext(MenubarMenuIdKey) ?? "";
  const open = createMemo(() => active.value !== null && active.value === menu);

  return (
    <button
      type="button"
      class={
        props.class
          ? `flex cursor-pointer select-none items-center rounded-sm px-3 py-1 text-sm font-medium outline-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground ${props.class}`
          : "flex cursor-pointer select-none items-center rounded-sm px-3 py-1 text-sm font-medium outline-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground"
      }
      data-menubar-trigger="true"
      data-menu-id={menu}
      data-state={open() ? "open" : "closed"}
      aria-haspopup="menu"
      aria-expanded={open() ? "true" : "false"}
      aria-controls={`${menu}-content`}
      {...others}
    >
      {props.children}
    </button>
  );
}
//# sourceMappingURL=MenubarTrigger.tsx.map
