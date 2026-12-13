import { cx } from "../_unframework/cx";
import { type FloatingAlign, floatingClasses } from "../lib/floating";
import { HoverCardContentIdKey, HoverCardOpenKey } from "./HoverCard";
import {
  type ComponentProps,
  type JSX,
  createMemo,
  mergeProps,
  splitProps,
  useContext,
} from "solid-js";

export interface HoverCardContentProps {
  align?: FloatingAlign;
  side?: "top" | "bottom";
  /** Pixels between the trigger and the card. */
  sideOffset?: number;
}

export interface HoverCardContentSlots {
  children?: JSX.Element;
}

export default function HoverCardContent(
  rawProps: HoverCardContentProps &
    HoverCardContentSlots &
    Omit<ComponentProps<"div">, "align" | "side" | "sideOffset" | "children" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const props = mergeProps(
    { align: "center", side: "bottom", sideOffset: 4 } satisfies Partial<HoverCardContentProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "align",
    "side",
    "sideOffset",
    "children",
    "class",
    "style",
  ]);

  const closed = createMemo(() => false);
  const open = useContext(HoverCardOpenKey) ?? {
    get value() {
      return closed();
    },
  };
  const id = useContext(HoverCardContentIdKey);

  return (
    <div
      id={id}
      class={cx(
        "z-50 w-64 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none",
        floatingClasses(props.side, props.align),
        open.value ? null : "hidden",
        props.class,
      )}
      style={{ ...{ margin: `${props.sideOffset}px 0` }, ...props.style }}
      data-hover-card-content="true"
      data-side={props.side}
      data-align={props.align}
      data-state={open.value ? "open" : "closed"}
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=HoverCardContent.tsx.map
