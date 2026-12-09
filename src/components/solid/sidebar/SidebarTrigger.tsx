import HugeIcon from "../icon/HugeIcon";
import { PanelLeftIcon } from "../icon/icons";
import { requestSidebarToggle } from "./toggle";
import { type ComponentProps, type JSX, children, splitProps } from "solid-js";

export interface SidebarTriggerProps {
  /** The id of the sidebar it toggles; without it, the nearest one. */
  target?: string;
}

export interface SidebarTriggerSlots {
  children?: JSX.Element;
}

export default function SidebarTrigger(
  props: SidebarTriggerProps &
    SidebarTriggerSlots &
    Omit<ComponentProps<"button">, "target" | "children" | "style" | "onClick"> & {
      style?: JSX.CSSProperties;
      onClick?: Extract<ComponentProps<"button">["onClick"], (event: never) => void>;
    },
) {
  const [, others] = splitProps(props, ["target", "children", "class", "onClick"]);

  const content = children(() => props.children);
  return (
    <button
      type="button"
      class={
        props.class
          ? `inline-flex size-8 items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${props.class}`
          : "inline-flex size-8 items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      }
      data-sidebar-trigger="true"
      aria-label="Toggle sidebar"
      aria-controls={props.target}
      onClick={(event) => {
        requestSidebarToggle(event.currentTarget, props.target);
        props.onClick?.(event);
      }}
      {...others}
    >
      {content() ?? <HugeIcon icon={PanelLeftIcon} class="size-4" />}
    </button>
  );
}
//# sourceMappingURL=SidebarTrigger.tsx.map
