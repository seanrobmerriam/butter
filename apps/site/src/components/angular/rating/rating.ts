import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { Component, ElementRef, computed, inject, input, viewChild } from "@angular/core";

export interface RatingProps {
  /** Rating value; fractions render partially filled stars (e.g. 4.5). */
  value: number;
  max?: number;
  /** Custom accessible label. Defaults to "Rated {value} out of {max}". */
  label?: string;
}

const starPath =
  "M12 2l2.917 6.256 6.855.834-5.056 4.702 1.325 6.774L12 17.207l-6.041 3.359 1.325-6.774-5.056-4.702 6.855-.834L12 2z";

@Component({
  selector: "uf-rating",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let max = this.max();
    @let label = this.label();
    @let clamped = this.clamped();
    @let stars = this.stars();
    <div
      class="inline-flex items-center gap-0.5 [&amp;_svg]:size-4"
      role="img"
      [attr.aria-label]="'aria-label' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-label'] : label ?? 'Rated ' + clamped + ' out of ' + max"
      data-rating="true"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      @for (star of stars; track star.index) {
        <span class="relative shrink-0">
          <svg
            class="text-muted-foreground/40"
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path [attr.d]="starPath" />
          </svg>
          @if (star.fill > 0) {
            <span class="absolute inset-0 overflow-hidden" [style.width]="star.fill * 100 + '%'">
              <svg class="text-primary" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
                <path [attr.d]="starPath" />
              </svg>
            </span>
          }
        </span>
      }
    </div>
  `,
})
export default class Rating {
  readonly value = input.required<number>();
  readonly max = input<number, number | undefined>(5, {
    transform: (value) => (value === undefined ? 5 : value),
  });
  readonly label = input<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly clamped = computed(() => Math.max(0, Math.min(this.value(), this.max())));
  protected readonly stars = computed(() =>
    Array.from({ length: this.max() }, (_, index) => ({
      index,
      fill: Math.max(0, Math.min(1, this.clamped() - index)),
    })),
  );
  protected readonly starPath = starPath;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=rating.ts.map
