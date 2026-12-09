import { cx } from "../_unframework/cx";
import { type FloatingAlign, type FloatingSide, floatingClasses } from "../lib/floating";
import { PopoverContentIdKey, PopoverOpenKey } from "./Popover";
import {
  type ComponentProps,
  type JSX,
  createMemo,
  mergeProps,
  splitProps,
  useContext,
} from "solid-js";

export interface PopoverContentProps {
  align?: FloatingAlign;
  side?: FloatingSide;
  /** Pixels between the trigger and the content. */
  sideOffset?: number;
}

export interface PopoverContentSlots {
  children?: JSX.Element;
}

export default function PopoverContent(
  rawProps: PopoverContentProps &
    PopoverContentSlots &
    Omit<ComponentProps<"div">, "align" | "side" | "sideOffset" | "children" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const props = mergeProps(
    { align: "center", side: "bottom", sideOffset: 4 } satisfies Partial<PopoverContentProps>,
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
  const open = useContext(PopoverOpenKey) ?? {
    get value() {
      return closed();
    },
  };
  const id = useContext(PopoverContentIdKey);

  return (
    <div
      id={id}
      class={cx(
        "z-50 w-72 rounded-lg border bg-popover p-4 text-popover-foreground shadow-md outline-none",
        floatingClasses(props.side, props.align),
        open.value ? null : "hidden",
        props.class,
      )}
      style={{ ...{ margin: `${props.sideOffset}px` }, ...props.style }}
      data-popover-content="true"
      data-side={props.side}
      data-align={props.align}
      data-state={open.value ? "open" : "closed"}
      role="dialog"
      aria-modal="false"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=PopoverContent.tsx.map
