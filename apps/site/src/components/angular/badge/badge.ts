import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { NgTemplateOutlet } from "@angular/common";
import { Component, ElementRef, inject, input, viewChild } from "@angular/core";

export type BadgeVariant =
  | "default"
  | "secondary"
  | "destructive"
  | "outline"
  | "success"
  | "warning"
  | "info";

export interface BadgeProps {
  variant?: BadgeVariant;
  /** Renders the badge as a link. */
  href?: string;
}

const baseStyles = [
  "inline-flex items-center gap-1 rounded-sm px-2.5 py-0.5 text-xs font-medium transition-colors",
  "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  "[&_svg]:pointer-events-none [&_svg]:size-3 [&_svg]:shrink-0",
  "[&>[data-icon=inline-start]]:order-first [&>[data-icon=inline-end]]:order-last",
].join(" ");
const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-primary text-primary-foreground hover:bg-primary/80",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  destructive: "bg-destructive/10 text-destructive-foreground hover:bg-destructive/20",
  outline:
    "border border-input bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
  success: "bg-success/10 text-success-foreground hover:bg-success/20",
  warning: "bg-warning/10 text-warning-foreground hover:bg-warning/20",
  info: "bg-info/10 text-info-foreground hover:bg-info/20",
};

@Component({
  selector: "uf-badge",
  imports: [NgTemplateOutlet, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let variant = this.variant();
    @let href = this.href();
    <ng-template #defaultSlot>
      <ng-content />
    </ng-template>
    @switch (href ? "a" : "div") {
      @case ("a") {
        <a
          [attr.href]="'href' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['href'] : href"
          [class]="[baseStyles, variantStyles[variant], this.class()].join(' ')"
          [style]="this.style()"
          [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
          [ufScope]="this.host"
          #ufElement
        >
          <ng-container [ngTemplateOutlet]="defaultSlot" />
        </a>
      } @case ("div") {
        <div
          [class]="[baseStyles, variantStyles[variant], this.class()].join(' ')"
          [style]="this.style()"
          [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
          [ufScope]="this.host"
          #ufElement
        >
          <ng-container [ngTemplateOutlet]="defaultSlot" />
        </div>
      }
    }
  `,
})
export default class Badge {
  readonly variant = input<BadgeVariant, BadgeVariant | undefined>("default", {
    transform: (value) => (value === undefined ? "default" : value),
  });
  readonly href = input<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLAnchorElement | HTMLDivElement>>("ufElement");
  protected readonly baseStyles = baseStyles;
  protected readonly variantStyles = variantStyles;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=badge.ts.map
