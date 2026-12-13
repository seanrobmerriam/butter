import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { isPlatformServer } from "@angular/common";
import { Component, ElementRef, PLATFORM_ID, inject, input, model, viewChild } from "@angular/core";

export interface SelectOptionData {
  value: string;
  label: string;
}

export interface SelectGroupData {
  label: string;
  options: SelectOptionData[];
}

export interface SelectProps {
  /** Options outside any group. They come before the groups. */
  options?: SelectOptionData[];
  /** Options in an <optgroup> each. */
  groups?: SelectGroupData[];
  name?: string;
  disabled?: boolean;
  required?: boolean;
  /** Shown, disabled, while no option is chosen. */
  placeholder?: string;
}

const classes = [
  "flex h-10 w-full items-center justify-between rounded-lg border border-input bg-background px-3 py-2 text-sm",
  "ring-offset-background",
  "placeholder:text-muted-foreground",
  "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  "aria-invalid:border-destructive aria-invalid:focus:ring-destructive",
  "disabled:cursor-not-allowed disabled:opacity-50",
  "[&>span]:line-clamp-1",
].join(" ");

@Component({
  selector: "uf-select",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let options = this.options();
    @let groups = this.groups();
    @let name = this.name();
    @let disabled = this.disabled();
    @let required = this.required();
    @let placeholder = this.placeholder();
    <select
      [attr.name]="'name' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['name'] : name"
      [attr.disabled]="'disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['disabled'] : disabled ? '' : null"
      [attr.required]="'required' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['required'] : required ? '' : null"
      [class]="[classes, this.class()].join(' ')"
      #valueField
      (change)="this.value.set(valueField.value)"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      @if (placeholder) {
        <option
          value=""
          disabled
          [defaultSelected]="onServer && this.value() === ''" [selected]="this.value() === ''"
        >{{ placeholder }}</option>
      }
      @for (option of options; track option.value) {
        <option
          [attr.value]="option.value"
          [defaultSelected]="onServer && this.value() === option.value" [selected]="this.value() === option.value"
        >{{ option.label }}</option>
      }
      @for (group of groups; track group.label) {
        <optgroup [attr.label]="group.label">
          @for (option of group.options; track option.value) {
            <option
              [attr.value]="option.value"
              [defaultSelected]="onServer && this.value() === option.value" [selected]="this.value() === option.value"
            >{{ option.label }}</option>
          }
        </optgroup>
      }
    </select>
  `,
})
export default class Select {
  readonly options = input<SelectOptionData[], SelectOptionData[] | undefined>([], {
    transform: (value) => (value === undefined ? [] : value),
  });
  readonly groups = input<SelectGroupData[], SelectGroupData[] | undefined>([], {
    transform: (value) => (value === undefined ? [] : value),
  });
  readonly name = input<string>();
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly required = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly placeholder = input<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly value = model<string>("");
  readonly ufElement = viewChild<ElementRef<HTMLSelectElement>>("ufElement");
  protected readonly onServer = isPlatformServer(inject(PLATFORM_ID));
  protected readonly classes = classes;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=select.ts.map
