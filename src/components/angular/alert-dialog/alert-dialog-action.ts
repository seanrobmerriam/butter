import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { buttonClasses } from "../button/styles";
import { Component, ElementRef, inject, input, viewChild } from "@angular/core";

export interface AlertDialogActionProps {
  variant?: "default" | "destructive";
  disabled?: boolean;
}

@Component({
  selector: "uf-alert-dialog-action",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let variant = this.variant();
    @let disabled = this.disabled();
    <button
      type="button"
      [class]="[buttonClasses(variant, 'sm'), this.class()].join(' ')"
      [attr.disabled]="'disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['disabled'] : disabled ? '' : null"
      data-alert-dialog-action="true"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </button>
  `,
})
export default class AlertDialogAction {
  readonly variant = input<"default" | "destructive", "default" | "destructive" | undefined>(
    "default",
    { transform: (value) => (value === undefined ? "default" : value) },
  );
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLButtonElement>>("ufElement");
  protected readonly buttonClasses = buttonClasses;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=alert-dialog-action.ts.map
