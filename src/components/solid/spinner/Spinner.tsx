import { cx } from "../_unframework/cx";
import { scopeAttributes } from "../_unframework/scopeAttributes";
import HugeIcon from "../icon/HugeIcon";
import { Loading03Icon } from "../icon/icons";
import { type ComponentProps, mergeProps, splitProps } from "solid-js";

export type SpinnerSize = "sm" | "default" | "lg";

export interface SpinnerProps {
  size?: SpinnerSize;
  /** Accessible loading announcement for screen readers */
  label?: string;
  color?: string;
}

const sizeStyles: Record<SpinnerSize, string> = { sm: "size-4", default: "size-6", lg: "size-8" };

export default function Spinner(
  rawProps: SpinnerProps & Omit<ComponentProps<typeof HugeIcon>, "size" | "label" | "color">,
) {
  const props = mergeProps(
    { size: "default", label: "Loading" } satisfies Partial<SpinnerProps>,
    rawProps,
  );
  const [, rest] = splitProps(props, ["size", "label", "color", "class", "style"]);

  return (
    <span
      role="status"
      class={props.class ? `contents ${props.class}` : "contents"}
      style={props.style}
      {...scopeAttributes(props)}
    >
      <HugeIcon
        icon={Loading03Icon}
        color={props.color}
        class={cx("animate-spin text-muted-foreground", sizeStyles[props.size])}
        {...restAttributes(rest)}
      />
      <span class="sr-only">{props.label}</span>
    </span>
  );
}

/** What the consumer passes, but the scope attributes of the styled parents, which the root keeps. */
function restAttributes(rest: object): Record<string, unknown> {
  const attributes: Record<string, unknown> = {};
  for (const [name, value] of Object.entries(rest)) {
    if (!name.startsWith("data-uf-")) attributes[name] = value;
  }
  return attributes;
}
//# sourceMappingURL=Spinner.tsx.map
