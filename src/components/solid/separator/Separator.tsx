import { cx } from "../_unframework/cx";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";

export interface SeparatorProps {
  orientation?: "horizontal" | "vertical";
  /** A purely visual separator, hidden from assistive technology. */
  decorative?: boolean;
}

export default function Separator(
  rawProps: SeparatorProps &
    Omit<ComponentProps<"div">, "orientation" | "decorative" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const props = mergeProps(
    { orientation: "horizontal", decorative: true } satisfies Partial<SeparatorProps>,
    rawProps,
  );
  const [, others] = splitProps(props, ["orientation", "decorative", "class"]);

  return (
    <div
      class={cx(
        "not-prose shrink-0 bg-border",
        props.orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
        props.class,
      )}
      role={props.decorative ? "none" : "separator"}
      aria-orientation={props.decorative ? undefined : props.orientation}
      {...others}
    />
  );
}
//# sourceMappingURL=Separator.tsx.map
