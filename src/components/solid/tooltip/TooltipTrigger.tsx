import { TooltipContentIdKey } from "./Tooltip";
import { type ComponentProps, type JSX, splitProps, useContext } from "solid-js";

export interface TooltipTriggerSlots {
  children?: JSX.Element;
}

export default function TooltipTrigger(
  props: TooltipTriggerSlots &
    Omit<ComponentProps<"span">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const contentId = useContext(TooltipContentIdKey);

  return (
    <span
      class={props.class ? `cursor-default ${props.class}` : "cursor-default"}
      data-tooltip-trigger="true"
      tabindex="0"
      aria-describedby={contentId}
      {...others}
    >
      {props.children}
    </span>
  );
}
//# sourceMappingURL=TooltipTrigger.tsx.map
