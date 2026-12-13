import { cx } from "../_unframework/cx";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";

export type AvatarSize = "sm" | "default" | "lg";

export interface AvatarProps {
  size?: AvatarSize;
}

export interface AvatarSlots {
  children?: JSX.Element;
}

const sizeStyles: Record<AvatarSize, string> = { sm: "size-8", default: "size-10", lg: "size-12" };

export default function Avatar(
  rawProps: AvatarProps &
    AvatarSlots &
    Omit<ComponentProps<"span">, "size" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const props = mergeProps({ size: "default" } satisfies Partial<AvatarProps>, rawProps);
  const [, others] = splitProps(props, ["size", "children", "class"]);

  return (
    <span
      class={cx(
        "relative flex shrink-0 overflow-hidden rounded-full",
        sizeStyles[props.size],
        props.class,
      )}
      {...others}
    >
      {props.children}
    </span>
  );
}
//# sourceMappingURL=Avatar.tsx.map
