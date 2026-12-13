import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { Component, ElementRef, inject, input, viewChild } from "@angular/core";

export interface SeparatorProps {
  orientation?: "horizontal" | "vertical";
  /** A purely visual separator, hidden from assistive technology. */
  decorative?: boolean;
}

@Component({
  selector: "uf-separator",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let orientation = this.orientation();
    @let decorative = this.decorative();
    <div
      class="not-prose shrink-0 bg-border"
      [class]="[orientation === 'horizontal' ? 'h-[1px] w-full' : 'h-full w-[1px]', this.class()].join(' ')"
      [attr.role]="'role' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['role'] : decorative ? 'none' : 'separator'"
      [attr.aria-orientation]="'aria-orientation' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-orientation'] : decorative ? undefined : orientation"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    ></div>
  `,
})
export default class Separator {
  readonly orientation = input<"horizontal" | "vertical", "horizontal" | "vertical" | undefined>(
    "horizontal",
    { transform: (value) => (value === undefined ? "horizontal" : value) },
  );
  readonly decorative = input<boolean, boolean | undefined>(true, {
    transform: (value) => (value === undefined ? true : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=separator.ts.map
