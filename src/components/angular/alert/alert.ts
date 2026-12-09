import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { Component, ElementRef, inject, input, viewChild } from "@angular/core";

export type AlertVariant = "default" | "destructive" | "success" | "warning" | "info";

export interface AlertProps {
  variant?: AlertVariant;
}

const baseStyles =
  "relative w-full rounded-lg p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4";
const variantStyles: Record<AlertVariant, string> = {
  default: "bg-muted/80 text-foreground [&>svg]:text-foreground",
  destructive: "bg-destructive/5 text-foreground [&>svg]:text-destructive",
  success: "bg-success/5 text-foreground [&>svg]:text-success",
  warning: "bg-warning/5 text-foreground [&>svg]:text-warning",
  info: "bg-info/5 text-foreground [&>svg]:text-info",
};

@Component({
  selector: "uf-alert",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let variant = this.variant();
    <div
      role="alert"
      [class]="[baseStyles, variantStyles[variant], this.class()].join(' ')"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </div>
  `,
})
export default class Alert {
  readonly variant = input<AlertVariant, AlertVariant | undefined>("default", {
    transform: (value) => (value === undefined ? "default" : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly baseStyles = baseStyles;
  protected readonly variantStyles = variantStyles;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=alert.ts.map
