import { cx } from "../_unframework/cx";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";
import "./InputGroup.uf.tsx.css";

export type InputGroupLayout = "inline" | "block";

export interface InputGroupProps {
  /** `inline` lays the parts out in a row (for InputGroupInput), `block` in a column (for InputGroupTextarea). */
  layout?: InputGroupLayout;
}

export interface InputGroupSlots {
  children?: JSX.Element;
}

export default function InputGroup(
  rawProps: InputGroupProps &
    InputGroupSlots &
    Omit<ComponentProps<"div">, "layout" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const props = mergeProps({ layout: "inline" } satisfies Partial<InputGroupProps>, rawProps);
  const [, others] = splitProps(props, ["layout", "children", "class"]);

  return (
    <div
      class={cx(
        "relative flex min-w-0 rounded-md border border-input bg-background",
        props.layout === "inline" ? "flex-row items-stretch" : "flex-col",
        props.class,
      )}
      data-input-group="true"
      data-layout={props.layout}
      data-uf-7301953d=""
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=InputGroup.tsx.map
