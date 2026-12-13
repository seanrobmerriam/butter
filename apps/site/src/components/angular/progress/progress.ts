import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { Component, ElementRef, computed, inject, input, viewChild } from "@angular/core";

export interface ProgressProps {
  value?: number;
  max?: number;
}

@Component({
  selector: "uf-progress",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let value = this.value();
    @let max = this.max();
    @let percentage = this.percentage();
    <div
      class="relative h-1 w-full overflow-hidden rounded-full bg-secondary"
      role="progressbar"
      [attr.aria-valuenow]="'aria-valuenow' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-valuenow'] : value"
      aria-valuemin="0"
      [attr.aria-valuemax]="'aria-valuemax' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-valuemax'] : max"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <div
        class="h-full w-full flex-1 bg-primary transition-all"
        [style.transform]="'translateX(-' + (100 - percentage) + '%)'"
      ></div>
    </div>
  `,
})
export default class Progress {
  readonly value = input<number, number | undefined>(0, {
    transform: (value) => (value === undefined ? 0 : value),
  });
  readonly max = input<number, number | undefined>(100, {
    transform: (value) => (value === undefined ? 100 : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly percentage = computed(() =>
    Math.min(Math.max((this.value() / this.max()) * 100, 0), 100),
  );
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=progress.ts.map
