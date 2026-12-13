import { cx } from "../_unframework/cx";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";

export interface DropdownMenuLabelProps {
  /** Indents the label to line up with checkbox and radio items. */
  inset?: boolean;
}

export interface DropdownMenuLabelSlots {
  children?: JSX.Element;
}

export default function DropdownMenuLabel(
  rawProps: DropdownMenuLabelProps &
    DropdownMenuLabelSlots &
    Omit<ComponentProps<"div">, "inset" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const props = mergeProps({ inset: false } satisfies Partial<DropdownMenuLabelProps>, rawProps);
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
//# sourceMappingURL=DropdownMenuLabel.tsx.map
