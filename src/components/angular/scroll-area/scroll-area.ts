import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { Component, ElementRef, inject, input, viewChild } from "@angular/core";

export type ScrollAreaOrientation = "vertical" | "horizontal" | "both";

export interface ScrollAreaProps {
  orientation?: ScrollAreaOrientation;
}

const overflowStyles: Record<ScrollAreaOrientation, string> = {
  vertical: "overflow-y-auto overflow-x-hidden",
  horizontal: "overflow-x-auto overflow-y-hidden",
  both: "overflow-auto",
};
const scrollbarStyles = [
  // Standard properties (Firefox, Chromium 121+)
  "[scrollbar-width:thin] [scrollbar-color:var(--border)_transparent]",
  // WebKit fallback (Safari)
  "[&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar]:h-2",
  "[&::-webkit-scrollbar-track]:bg-transparent",
  "[&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-thumb]:rounded-full",
].join(" ");

@Component({
  selector: "uf-scroll-area",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let orientation = this.orientation();
    <div
      class="relative"
      [class]="[overflowStyles[orientation], scrollbarStyles, this.class()].join(' ')"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </div>
  `,
})
export default class ScrollArea {
  readonly orientation = input<ScrollAreaOrientation, ScrollAreaOrientation | undefined>(
    "vertical",
    { transform: (value) => (value === undefined ? "vertical" : value) },
  );
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly overflowStyles = overflowStyles;
  protected readonly scrollbarStyles = scrollbarStyles;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=scroll-area.ts.map
