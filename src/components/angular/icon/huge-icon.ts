import { Fallthrough } from "../_unframework/Fallthrough";
import type { SvgListeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { styleObject } from "../_unframework/styleObject";
import { type HugeIconData, iconNodes } from "./icon-nodes";
import { Component, ElementRef, inject, input, viewChild } from "@angular/core";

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

@Component({
  selector: "uf-huge-icon",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let icon = this.icon();
    @let size = this.size();
    @let color = this.color();
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      [attr.color]="'color' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['color'] : color"
      [style]="{ ...styleObject(typeof size === 'number' ? { width: size + 'px', height: size + 'px' } : undefined), ...this.style() }"
      class="icon"
      [class]="[typeof size === 'string' ? sizeClasses[size] : null, this.class()].join(' ')"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      @for (node of iconNodes(icon); track node.key) {
        <g
          [attr.opacity]="node.opacity"
          [attr.fill]="node.fill"
          [attr.stroke]="node.stroke"
          [attr.stroke-width]="node.strokeWidth"
          [attr.stroke-linecap]="node.strokeLinecap"
          [attr.stroke-linejoin]="node.strokeLinejoin"
          [attr.fill-rule]="node.fillRule"
          [attr.clip-rule]="node.clipRule"
        >
          @if (node.tag === "path") {
            <path [attr.d]="node.d" />
          }
          @if (node.tag === "circle") {
            <circle
              [attr.cx]="node.cx"
              [attr.cy]="node.cy"
              [attr.r]="node.r"
              [attr.transform]="node.transform"
            />
          }
          @if (node.tag === "ellipse") {
            <ellipse
              [attr.cx]="node.cx"
              [attr.cy]="node.cy"
              [attr.rx]="node.rx"
              [attr.ry]="node.ry"
              [attr.transform]="node.transform"
            />
          }
          @if (node.tag === "rect") {
            <rect
              [attr.x]="node.x"
              [attr.y]="node.y"
              [attr.width]="node.width"
              [attr.height]="node.height"
              [attr.rx]="node.rx"
              [attr.transform]="node.transform"
            />
          }
        </g>
      }
    </svg>
  `,
})
export default class HugeIcon {
  readonly icon = input.required<HugeIconData>();
  readonly size = input<HugeIconSize | number>();
  readonly color = input<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<SvgListeners>();
  readonly ufElement = viewChild<ElementRef<SVGSVGElement>>("ufElement");
  protected readonly iconNodes = iconNodes;
  protected readonly sizeClasses = sizeClasses;
  protected readonly styleObject = styleObject;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=huge-icon.ts.map
