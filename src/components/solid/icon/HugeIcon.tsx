import { KeyedFor } from "../_unframework/KeyedFor";
import { cx } from "../_unframework/cx";
import { styleProperties } from "../_unframework/styleProperties";
import { type HugeIconData, iconNodes } from "./icon-nodes";
import { type ComponentProps, type JSX, Show, splitProps } from "solid-js";

export type HugeIconSize = "xs" | "sm" | "base" | "md" | "lg" | "xl";

export interface HugeIconProps {
  icon: HugeIconData;
  /** Named Tailwind size tokens, or a number (pixels) for width/height */
  size?: HugeIconSize | number;
  /** Forwarded to the root SVG (e.g. currentColor context) */
  color?: string;
}

const sizeClasses: Record<HugeIconSize, string> = {
  xs: "size-3",
  sm: "size-4",
  base: "size-5",
  md: "size-6",
  lg: "size-7",
  xl: "size-8",
};

export default function HugeIcon(
  props: HugeIconProps &
    Omit<ComponentProps<"svg">, "icon" | "size" | "color" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const [, others] = splitProps(props, ["icon", "size", "color", "class", "style"]);

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      color={props.color}
      style={{
        ...styleProperties(
          typeof props.size === "number"
            ? { width: `${props.size}px`, height: `${props.size}px` }
            : undefined,
        ),
        ...props.style,
      }}
      class={cx(
        "icon",
        typeof props.size === "string" ? sizeClasses[props.size] : null,
        props.class,
      )}
      {...others}
    >
      <KeyedFor each={iconNodes(props.icon)} by={(node) => node.key}>
        {(node) => (
          <g
            opacity={node.value.opacity}
            fill={node.value.fill}
            stroke={node.value.stroke}
            stroke-width={node.value.strokeWidth}
            stroke-linecap={node.value.strokeLinecap}
            stroke-linejoin={node.value.strokeLinejoin}
            fill-rule={node.value.fillRule}
            clip-rule={node.value.clipRule}
          >
            <Show when={node.value.tag === "path" ? { node: node.value } : undefined}>
              {(narrowed) => <path d={narrowed().node.d} />}
            </Show>
            <Show when={node.value.tag === "circle" ? { node: node.value } : undefined}>
              {(narrowed) => (
                <circle
                  cx={narrowed().node.cx}
                  cy={narrowed().node.cy}
                  r={narrowed().node.r}
                  transform={narrowed().node.transform}
                />
              )}
            </Show>
            <Show when={node.value.tag === "ellipse" ? { node: node.value } : undefined}>
              {(narrowed) => (
                <ellipse
                  cx={narrowed().node.cx}
                  cy={narrowed().node.cy}
                  rx={narrowed().node.rx}
                  ry={narrowed().node.ry}
                  transform={narrowed().node.transform}
                />
              )}
            </Show>
            <Show when={node.value.tag === "rect" ? { node: node.value } : undefined}>
              {(narrowed) => (
                <rect
                  x={narrowed().node.x}
                  y={narrowed().node.y}
                  width={narrowed().node.width}
                  height={narrowed().node.height}
                  rx={narrowed().node.rx}
                  transform={narrowed().node.transform}
                />
              )}
            </Show>
          </g>
        )}
      </KeyedFor>
    </svg>
  );
}
//# sourceMappingURL=HugeIcon.tsx.map
