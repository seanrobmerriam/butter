import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import HugeIcon from "../icon/huge-icon";
import { ArrowLeft01Icon } from "../icon/icons";
import { NgTemplateOutlet } from "@angular/common";
import { Component, ElementRef, inject, input, viewChild } from "@angular/core";

export interface PaginationPreviousProps {
  /** Renders an anchor when set, a button otherwise (matches Button). */
  href?: string;
}

@Component({
  selector: "uf-pagination-previous",
  imports: [HugeIcon, NgTemplateOutlet, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let href = this.href();
    <ng-template #defaultSlot>
      <ng-content>Previous</ng-content>
    </ng-template>
    @switch (href ? "a" : "button") {
      @case ("a") {
        <a
          [attr.href]="'href' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['href'] : href"
          [attr.type]="'type' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['type'] : href ? undefined : 'button'"
          aria-label="Go to previous page"
          class="inline-flex items-center justify-center gap-1 pl-2.5 pr-4 h-9 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 hover:bg-accent hover:text-accent-foreground"
          [class]="this.class()"
          [style]="this.style()"
          [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
          [ufScope]="this.host"
          #ufElement
        >
          <uf-huge-icon [icon]="ArrowLeft01Icon" [class]="'size-4'" />
          <span>
            <ng-container [ngTemplateOutlet]="defaultSlot" />
          </span>
        </a>
      } @case ("button") {
        <button
          [attr.type]="'type' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['type'] : href ? undefined : 'button'"
          aria-label="Go to previous page"
          class="inline-flex items-center justify-center gap-1 pl-2.5 pr-4 h-9 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 hover:bg-accent hover:text-accent-foreground"
          [class]="this.class()"
          [style]="this.style()"
          [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
          [ufScope]="this.host"
          #ufElement
        >
          <uf-huge-icon [icon]="ArrowLeft01Icon" [class]="'size-4'" />
          <span>
            <ng-container [ngTemplateOutlet]="defaultSlot" />
          </span>
        </button>
      }
    }
  `,
})
export default class PaginationPrevious {
  readonly href = input<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLAnchorElement | HTMLButtonElement>>("ufElement");
  protected readonly ArrowLeft01Icon = ArrowLeft01Icon;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=pagination-previous.ts.map
