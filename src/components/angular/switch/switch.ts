import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { Component, ElementRef, inject, input, model, viewChild } from "@angular/core";

export interface SwitchProps {
  /** Submits "on" or "off" under this name with a form. */
  name?: string;
  disabled?: boolean;
}

@Component({
  selector: "uf-switch",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let name = this.name();
    @let disabled = this.disabled();
    @let checked = this.checked();
    <button
      type="button"
      role="switch"
      [attr.aria-checked]="'aria-checked' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-checked'] : checked ? 'true' : 'false'"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : checked ? 'checked' : 'unchecked'"
      [attr.disabled]="'disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['disabled'] : disabled ? '' : null"
      data-switch="true"
      class="peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input"
      (click)="onClick()"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <span
        class="pointer-events-none block size-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
        [attr.data-state]="checked ? 'checked' : 'unchecked'"
      ></span>
      @if (name && checked) {
        <input type="hidden" [attr.name]="name" value="on" data-switch-input="true" />
      }
      @if (name && !checked) {
        <input type="hidden" [attr.name]="name" value="off" data-switch-input="true" />
      }
    </button>
  `,
})
export default class Switch {
  readonly name = input<string>();
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly checked = model<boolean>(false);
  readonly ufElement = viewChild<ElementRef<HTMLButtonElement>>("ufElement");

  protected onClick() {
    this.checked.set(!this.checked());
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=switch.ts.map
