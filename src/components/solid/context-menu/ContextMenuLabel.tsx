import { cx } from "../_unframework/cx";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";

export interface ContextMenuLabelProps {
  /** Indents the label to line up with checkbox and radio items. */
  inset?: boolean;
}

export interface ContextMenuLabelSlots {
  children?: JSX.Element;
}

export default function ContextMenuLabel(
  rawProps: ContextMenuLabelProps &
    ContextMenuLabelSlots &
    Omit<ComponentProps<"div">, "inset" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const props = mergeProps({ inset: false } satisfies Partial<ContextMenuLabelProps>, rawProps);
  const [, others] = splitProps(props, ["inset", "children", "class"]);

  return (
    <div
      class={cx("px-2 py-1.5 text-sm font-semibold", props.inset ? "pl-8" : null, props.class)}
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=ContextMenuLabel.tsx.map
