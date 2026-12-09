import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import HugeIcon from "../icon/huge-icon";
import { Tick02Icon } from "../icon/icons";
import { Component, ElementRef, inject, input, model, viewChild } from "@angular/core";

export interface CheckboxProps {
  disabled?: boolean;
  required?: boolean;
  name?: string;
  /** Submitted with the form when checked (default "on", as the browser does). */
  value?: string;
}

const inputClasses = [
  "peer size-4 shrink-0 appearance-none rounded-sm border border-border bg-background",
  "cursor-pointer transition-colors",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "disabled:cursor-not-allowed disabled:opacity-50",
  "checked:bg-primary checked:border-primary",
  "aria-invalid:border-destructive",
].join(" ");

@Component({
  selector: "uf-checkbox",
  imports: [HugeIcon, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let disabled = this.disabled();
    @let required = this.required();
    @let name = this.name();
    @let value = this.value();
    <span class="relative inline-flex items-center justify-center" [ufScope]="this.host" #ufElement>
      <input
        type="checkbox"
        [attr.name]="'name' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['name'] : name"
        [attr.value]="'value' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['value'] : value"
        [attr.disabled]="'disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['disabled'] : disabled ? '' : null"
        [attr.required]="'required' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['required'] : required ? '' : null"
        [class]="[inputClasses, this.class()].join(' ')"
        #checkedField
        [checked]="this.checked()"
        (change)="this.checked.set(checkedField.checked)"
        [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
        [style]="this.style()"
      />
      <uf-huge-icon
        [icon]="Tick02Icon"
        [class]="'pointer-events-none absolute size-3 text-primary-foreground opacity-0 peer-checked:opacity-100 transition-opacity'"
      />
    </span>
  `,
})
export default class Checkbox {
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly required = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly name = input<string>();
  readonly value = input<string, string | undefined>("on", {
    transform: (value) => (value === undefined ? "on" : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly checked = model<boolean>(false);
  readonly ufElement = viewChild<ElementRef<HTMLSpanElement>>("ufElement");
  protected readonly Tick02Icon = Tick02Icon;
  protected readonly inputClasses = inputClasses;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=checkbox.ts.map
