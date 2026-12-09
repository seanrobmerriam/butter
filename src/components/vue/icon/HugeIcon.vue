<script setup lang="ts">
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

const { icon, size = undefined, color = undefined } = defineProps<HugeIconProps>();
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    :color="color"
    :style="typeof size === 'number' ? { width: `${size}px`, height: `${size}px` } : undefined"
    class="icon"
    :class="typeof size === 'string' ? sizeClasses[size] : null"
  >
    <g
      v-for="node in iconNodes(icon)"
      :key="node.key"
      :opacity="node.opacity"
      :fill="node.fill"
      :stroke="node.stroke"
      :stroke-width="node.strokeWidth"
      :stroke-linecap="node.strokeLinecap"
      :stroke-linejoin="node.strokeLinejoin"
      :fill-rule="node.fillRule"
      :clip-rule="node.clipRule"
    >
      <path v-if="node.tag === 'path'" :d="node.d" />
      <circle
        v-if="node.tag === 'circle'"
        :cx="node.cx"
        :cy="node.cy"
        :r="node.r"
        :transform="node.transform"
      />
      <ellipse
        v-if="node.tag === 'ellipse'"
        :cx="node.cx"
        :cy="node.cy"
        :rx="node.rx"
        :ry="node.ry"
        :transform="node.transform"
      />
      <rect
        v-if="node.tag === 'rect'"
        :x="node.x"
        :y="node.y"
        :width="node.width"
        :height="node.height"
        :rx="node.rx"
        :transform="node.transform"
      />
    </g>
  </svg>
</template>
