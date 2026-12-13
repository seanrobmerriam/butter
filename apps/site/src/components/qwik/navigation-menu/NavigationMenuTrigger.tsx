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

export default component$<
  Omit<PropsOf<"button">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  const none = useComputed$((): string | null => null);
  const active = useContext(NavigationMenuActiveKey, (provided?) =>
    provided === undefined ? none : provided,
  );
  const item = useContext(NavigationMenuItemIdKey, (provided?) =>
    provided === undefined ? "" : provided,
  );
  const open = useComputed$(() => active.value !== null && active.value === item);

  return (
    <button
      type="button"
      class={[
        "group inline-flex h-9 w-max items-center justify-center gap-1 rounded-md bg-transparent px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-accent/50 data-[state=open]:text-accent-foreground",
        className,
      ]}
      data-navigation-menu-trigger="true"
      data-state={open.value ? "open" : "closed"}
      aria-expanded={open.value ? "true" : "false"}
      aria-controls={`${item}-content`}
      style={style}
      {...attributes}
    >
      <Slot />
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
});
//# sourceMappingURL=NavigationMenuTrigger.tsx.map
