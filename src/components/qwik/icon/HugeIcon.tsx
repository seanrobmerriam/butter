import { styleObject } from "../_unframework/styleObject";
import { type HugeIconData, iconNodes } from "./icon-nodes";
import { type CSSProperties, type ClassList, type PropsOf, component$ } from "@qwik.dev/core";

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

export default component$<
  HugeIconProps &
    Omit<PropsOf<"svg">, "icon" | "size" | "color" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ icon, size, color, class: className, style, ...attributes }) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      color={color}
      style={{
        ...styleObject(
          typeof size === "number" ? { width: `${size}px`, height: `${size}px` } : undefined,
        ),
        ...style,
      }}
      class={["icon", typeof size === "string" ? sizeClasses[size] : null, className]}
      {...attributes}
    >
      {iconNodes(icon).map((node) => (
        <g
          key={node.key}
          opacity={node.opacity}
          fill={node.fill}
          stroke={node.stroke}
          stroke-width={node.strokeWidth}
          stroke-linecap={node.strokeLinecap}
          stroke-linejoin={node.strokeLinejoin}
          fill-rule={node.fillRule}
          clip-rule={node.clipRule}
        >
          <>{node.tag === "path" ? <path d={node.d} /> : null}</>
          <>
            {node.tag === "circle" ? (
              <circle cx={node.cx} cy={node.cy} r={node.r} transform={node.transform} />
            ) : null}
          </>
          <>
            {node.tag === "ellipse" ? (
              <ellipse
                cx={node.cx}
                cy={node.cy}
                rx={node.rx}
                ry={node.ry}
                transform={node.transform}
              />
            ) : null}
          </>
          {node.tag === "rect" ? (
            <rect
              x={node.x}
              y={node.y}
              width={node.width}
              height={node.height}
              rx={node.rx}
              transform={node.transform}
            />
          ) : null}
        </g>
      ))}
    </svg>
  );
});
//# sourceMappingURL=HugeIcon.tsx.map
