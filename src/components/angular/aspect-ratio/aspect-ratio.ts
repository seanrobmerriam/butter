import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { Component, ElementRef, inject, input, viewChild } from "@angular/core";

export interface AspectRatioProps {
  /** Width divided by height (default 16 / 9). */
  ratio?: number;
}

@Component({
  selector: "uf-aspect-ratio",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let ratio = this.ratio();
    <div
      class="relative w-full"
      [style]="{ 'padding-bottom': 100 / ratio + '%', ...this.style() }"
      [class]="this.class()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <div class="absolute inset-0">
        <ng-content />
      </div>
    </div>
  `,
})
export default class AspectRatio {
  readonly ratio = input<number, number | undefined>(1.7777777777777777, {
    transform: (value) => (value === undefined ? 1.7777777777777777 : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=aspect-ratio.ts.map
