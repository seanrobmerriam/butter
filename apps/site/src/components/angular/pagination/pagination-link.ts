import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { NgTemplateOutlet } from "@angular/common";
import { Component, ElementRef, inject, input, viewChild } from "@angular/core";

export type PaginationLinkSize = "sm" | "default" | "lg";

export interface PaginationLinkProps {
  /** Renders an anchor when set, a button otherwise (matches Button). */
  href?: string;
  isActive?: boolean;
  size?: PaginationLinkSize;
  /** Square link sized for a single icon or page number (matches Button's iconOnly). */
  iconOnly?: boolean;
}

const sizeStyles: Record<PaginationLinkSize, string> = {
  sm: "h-8 px-3 text-xs",
  default: "h-9 px-4 py-2",
  lg: "h-10 px-8",
};
const iconOnlySizeStyles: Record<PaginationLinkSize, string> = {
  sm: "size-8 text-xs",
  default: "size-9",
  lg: "size-10",
};

@Component({
  selector: "uf-pagination-link",
  imports: [NgTemplateOutlet, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let href = this.href();
    @let isActive = this.isActive();
    @let size = this.size();
    @let iconOnly = this.iconOnly();
    <ng-template #defaultSlot>
      <ng-content />
    </ng-template>
    @switch (href ? "a" : "button") {
      @case ("a") {
        <a
          [attr.href]="'href' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['href'] : href"
          [attr.type]="'type' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['type'] : href ? undefined : 'button'"
          [attr.aria-current]="'aria-current' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-current'] : isActive ? 'page' : undefined"
          class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
          [class]="[isActive
            ? 'border border-input bg-background hover:bg-accent hover:text-accent-foreground'
            : 'hover:bg-accent hover:text-accent-foreground', iconOnly ? iconOnlySizeStyles[size] : sizeStyles[size], this.class()].join(' ')"
          [style]="this.style()"
          [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
          [ufScope]="this.host"
          #ufElement
        >
          <ng-container [ngTemplateOutlet]="defaultSlot" />
        </a>
      } @case ("button") {
        <button
          [attr.type]="'type' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['type'] : href ? undefined : 'button'"
          [attr.aria-current]="'aria-current' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-current'] : isActive ? 'page' : undefined"
          class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
          [class]="[isActive
            ? 'border border-input bg-background hover:bg-accent hover:text-accent-foreground'
            : 'hover:bg-accent hover:text-accent-foreground', iconOnly ? iconOnlySizeStyles[size] : sizeStyles[size], this.class()].join(' ')"
          [style]="this.style()"
          [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
          [ufScope]="this.host"
          #ufElement
        >
          <ng-container [ngTemplateOutlet]="defaultSlot" />
        </button>
      }
    }
  `,
})
export default class PaginationLink {
  readonly href = input<string>();
  readonly isActive = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly size = input<PaginationLinkSize, PaginationLinkSize | undefined>("default", {
    transform: (value) => (value === undefined ? "default" : value),
  });
  readonly iconOnly = input<boolean, boolean | undefined>(true, {
    transform: (value) => (value === undefined ? true : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLAnchorElement | HTMLButtonElement>>("ufElement");
  protected readonly iconOnlySizeStyles = iconOnlySizeStyles;
  protected readonly sizeStyles = sizeStyles;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=pagination-link.ts.map
