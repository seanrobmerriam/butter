import { NavigationMenuActiveKey } from "./NavigationMenu";
import { NavigationMenuItemIdKey } from "./NavigationMenuItem";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface NavigationMenuTriggerSlots {
  children?: JSX.Element;
}

export default function NavigationMenuTrigger(
  props: NavigationMenuTriggerSlots &
    Omit<ComponentProps<"button">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const none = createMemo((): string | null => null);
  const active = useContext(NavigationMenuActiveKey) ?? {
    get value() {
      return none();
    },
  };
  const item = useContext(NavigationMenuItemIdKey) ?? "";
  const open = createMemo(() => active.value !== null && active.value === item);

  return (
    <button
      type="button"
      class={
        props.class
          ? `group inline-flex h-9 w-max items-center justify-center gap-1 rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-accent/50 data-[state=open]:text-accent-foreground ${props.class}`
          : "group inline-flex h-9 w-max items-center justify-center gap-1 rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-accent/50 data-[state=open]:text-accent-foreground"
      }
      data-navigation-menu-trigger="true"
      data-state={open() ? "open" : "closed"}
      aria-expanded={open() ? "true" : "false"}
      aria-controls={`${item}-content`}
      {...others}
    >
      {props.children}
      <svg
        class="size-3 transition-transform duration-200 group-data-[state=open]:rotate-180"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );
}
//# sourceMappingURL=NavigationMenuTrigger.tsx.map
