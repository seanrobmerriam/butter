import { cx } from "../_unframework/cx";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";

export interface EmptyMediaProps {
  variant?: "default" | "icon";
}

export interface EmptyMediaSlots {
  children?: JSX.Element;
}

export default function EmptyMedia(
  rawProps: EmptyMediaProps &
    EmptyMediaSlots &
    Omit<ComponentProps<"div">, "variant" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const props = mergeProps({ variant: "default" } satisfies Partial<EmptyMediaProps>, rawProps);
  const [, others] = splitProps(props, ["variant", "children", "class"]);

  return (
    <div
      class={cx(
        "flex items-center justify-center",
        props.variant === "icon"
          ? "rounded-full bg-muted/60 p-2.5 [&_svg]:size-5 [&_svg]:text-muted-foreground"
          : null,
        props.class,
      )}
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=EmptyMedia.tsx.map
