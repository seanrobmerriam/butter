<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { type HugeIconData, iconNodes } from "./icon-nodes";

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
</script>

<script lang="ts">
  import { mergeStyle } from "../_unframework/mergeStyle";
  import { styleText } from "../_unframework/styleText";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["svg"],
    "icon" | "size" | "color" | "children" | "class" | "style" | "ref"
  > &
    HugeIconProps & {
      class?: ClassValue;
      style?: string;
      ref?: SVGElementTagNameMap["svg"] | null;
    };

  let {
    icon,
    size,
    color,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();
</script>

<svg
  viewBox="0 0 24 24"
  fill="none"
  aria-hidden="true"
  {color}
  class={["icon", typeof size === "string" ? sizeClasses[size] : null, className]}
  style={mergeStyle({}, [styleText(typeof size === "number" ? { width: `${size}px`, height: `${size}px` } : undefined), style].join("; "))}
  bind:this={ref}
  {...attributes}
>
  {#each iconNodes(icon) as node (node.key)}
    <g
      opacity={node.opacity}
      fill={node.fill}
      stroke={node.stroke}
      stroke-width={node.strokeWidth}
      stroke-linecap={node.strokeLinecap}
      stroke-linejoin={node.strokeLinejoin}
      fill-rule={node.fillRule}
      clip-rule={node.clipRule}
    >
      {#if node.tag === "path"}
        <path d={node.d} />
      {/if}{#if node.tag === "circle"}
        <circle cx={node.cx} cy={node.cy} r={node.r} transform={node.transform} />
      {/if}{#if node.tag === "ellipse"}
        <ellipse cx={node.cx} cy={node.cy} rx={node.rx} ry={node.ry} transform={node.transform} />
      {/if}{#if node.tag === "rect"}
        <rect
          x={node.x}
          y={node.y}
          width={node.width}
          height={node.height}
          rx={node.rx}
          transform={node.transform}
        />
      {/if}
    </g>
  {/each}
</svg>
