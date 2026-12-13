import { cx } from "../_unframework/cx";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";

export type InputGroupAddonAlign = "inline-start" | "inline-end" | "block-start" | "block-end";

export interface InputGroupAddonProps {
  /** Where the addon sits: beside the input (`inline-*`) or above/below a textarea (`block-*`). */
  align?: InputGroupAddonAlign;
}

export interface InputGroupAddonSlots {
  children?: JSX.Element;
}

export default function InputGroupAddon(
  rawProps: InputGroupAddonProps &
    InputGroupAddonSlots &
    Omit<ComponentProps<"div">, "align" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const props = mergeProps(
    { align: "inline-start" } satisfies Partial<InputGroupAddonProps>,
    rawProps,
  );
  const [, others] = splitProps(props, ["align", "children", "class"]);

  return (
    <div
      class={cx(
        "flex items-center gap-1 text-muted-foreground",
        props.align === "inline-start" || props.align === "inline-end" ? "px-3" : "px-3 py-2",
        props.class,
      )}
      data-input-group-addon="true"
      data-align={props.align}
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=InputGroupAddon.tsx.map
