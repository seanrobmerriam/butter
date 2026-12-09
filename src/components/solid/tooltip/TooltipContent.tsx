import { cx } from "../_unframework/cx";
import { type FloatingSide, floatingClasses } from "../lib/floating";
import { TooltipContentIdKey, TooltipOpenKey } from "./Tooltip";
import {
  type ComponentProps,
  type JSX,
  createMemo,
  mergeProps,
  splitProps,
  useContext,
} from "solid-js";

export interface TooltipContentProps {
  side?: FloatingSide;
}

export interface TooltipContentSlots {
  children?: JSX.Element;
}

export default function TooltipContent(
  rawProps: TooltipContentProps &
    TooltipContentSlots &
    Omit<ComponentProps<"div">, "side" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const props = mergeProps({ side: "top" } satisfies Partial<TooltipContentProps>, rawProps);
  const [, others] = splitProps(props, ["side", "children", "class"]);

  const closed = createMemo(() => false);
  const open = useContext(TooltipOpenKey) ?? {
    get value() {
      return closed();
    },
  };
  const id = useContext(TooltipContentIdKey);

  return (
    <div
      id={id}
      class={cx(
        "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md whitespace-nowrap m-1",
        floatingClasses(props.side, "center"),
        open.value ? null : "invisible",
        props.class,
      )}
      data-tooltip-content="true"
      data-side={props.side}
      data-state={open.value ? "open" : "closed"}
      role="tooltip"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=TooltipContent.tsx.map
