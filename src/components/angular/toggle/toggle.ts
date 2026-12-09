import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import {
  type ToggleSize,
  type ToggleVariant,
  toggleBase,
  toggleSizes,
  toggleVariants,
} from "./styles";
import { Component, ElementRef, inject, input, model, viewChild } from "@angular/core";

export interface ToggleProps {
  variant?: ToggleVariant;
  size?: ToggleSize;
  disabled?: boolean;
}

@Component({
  selector: "uf-toggle",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let variant = this.variant();
    @let size = this.size();
    @let disabled = this.disabled();
    @let pressed = this.pressed();
    <button
      type="button"
      data-toggle="true"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : pressed ? 'on' : 'off'"
      [attr.aria-pressed]="'aria-pressed' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-pressed'] : pressed ? 'true' : 'false'"
      [attr.disabled]="'disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['disabled'] : disabled ? '' : null"
      class="rounded-md"
      [class]="[toggleBase, toggleVariants[variant], toggleSizes[size], this.class()].join(' ')"
      (click)="onClick()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </button>
  `,
})
export default class Toggle {
  readonly variant = input<ToggleVariant, ToggleVariant | undefined>("default", {
    transform: (value) => (value === undefined ? "default" : value),
  });
  readonly size = input<ToggleSize, ToggleSize | undefined>("default", {
    transform: (value) => (value === undefined ? "default" : value),
  });
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly pressed = model<boolean>(false);
  readonly ufElement = viewChild<ElementRef<HTMLButtonElement>>("ufElement");
  protected readonly toggleBase = toggleBase;
  protected readonly toggleSizes = toggleSizes;
  protected readonly toggleVariants = toggleVariants;

  protected onClick() {
    this.pressed.set(!this.pressed());
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=toggle.ts.map
