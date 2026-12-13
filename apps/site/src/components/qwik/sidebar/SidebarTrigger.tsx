import HugeIcon from "../icon/HugeIcon";
import { PanelLeftIcon } from "../icon/icons";
import { requestSidebarToggle } from "./toggle";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
} from "@qwik.dev/core";

export interface SidebarTriggerProps {
  /** The id of the sidebar it toggles; without it, the nearest one. */
  target?: string;
}

export default component$<
  SidebarTriggerProps &
    Omit<PropsOf<"button">, "target" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ target, class: className, style, onClick$, ...attributes }) => {
  return (
    <button
      type="button"
      class={[
        "inline-flex size-8 items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      ]}
      data-sidebar-trigger="true"
      aria-label="Toggle sidebar"
      aria-controls={target}
      onClick$={[
        $((_: PointerEvent, element: Element) => requestSidebarToggle(element, target)),
        onClick$,
      ]}
      style={style}
      {...attributes}
    >
      <Slot>
        <HugeIcon icon={PanelLeftIcon} class={["size-4"]} />
      </Slot>
    </button>
  );
});
//# sourceMappingURL=SidebarTrigger.tsx.map
