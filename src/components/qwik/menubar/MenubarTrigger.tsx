import { MenubarActiveKey } from "./Menubar";
import { MenubarMenuIdKey } from "./MenubarMenu";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"button">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  const none = useComputed$((): string | null => null);
  const active = useContext(MenubarActiveKey, (provided?) =>
    provided === undefined ? none : provided,
  );
  const menu = useContext(MenubarMenuIdKey, (provided?) =>
    provided === undefined ? "" : provided,
  );
  const open = useComputed$(() => active.value !== null && active.value === menu);

  return (
    <button
      type="button"
      class={[
        "flex cursor-pointer select-none items-center rounded-sm px-3 py-1 text-sm font-medium outline-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
        className,
      ]}
      data-menubar-trigger="true"
      data-menu-id={menu}
      data-state={open.value ? "open" : "closed"}
      aria-haspopup="menu"
      aria-expanded={open.value ? "true" : "false"}
      aria-controls={`${menu}-content`}
      style={style}
      {...attributes}
    >
      <Slot />
    </button>
  );
});
//# sourceMappingURL=MenubarTrigger.tsx.map
