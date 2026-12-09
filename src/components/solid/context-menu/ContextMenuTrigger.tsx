import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface ContextMenuTriggerSlots {
  children?: JSX.Element;
}

export default function ContextMenuTrigger(
  props: ContextMenuTriggerSlots &
    Omit<ComponentProps<"div">, "children" | "style" | "onContextMenu"> & {
      style?: JSX.CSSProperties;
      onContextMenu?: Extract<ComponentProps<"div">["onContextMenu"], (event: never) => void>;
    },
) {
  const [, others] = splitProps(props, ["children", "onContextMenu"]);

  return (
    <div
      role="presentation"
      data-context-menu-trigger="true"
      onContextMenu={(event) => {
        event.preventDefault();
        props.onContextMenu?.(event);
      }}
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=ContextMenuTrigger.tsx.map
