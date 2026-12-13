import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { TextCaret } from "../_unframework/TextCaret";
import { Component, ElementRef, inject, input, model, viewChild } from "@angular/core";

export interface TextareaProps {
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  invalid?: boolean;
  name?: string;
  rows?: number;
}

@Component({
  selector: "uf-textarea",
  imports: [ScopeAttributes, Fallthrough, TextCaret],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let placeholder = this.placeholder();
    @let disabled = this.disabled();
    @let required = this.required();
    @let invalid = this.invalid();
    @let name = this.name();
    @let rows = this.rows();
    <textarea
      class="flex min-h-[80px] w-full rounded-lg border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive"
      [class]="[invalid ? 'border-destructive focus-visible:ring-destructive' : 'border-input focus-visible:ring-ring', this.class()].join(' ')"
      [attr.placeholder]="'placeholder' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['placeholder'] : placeholder"
      [attr.disabled]="'disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['disabled'] : disabled ? '' : null"
      [attr.required]="'required' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['required'] : required ? '' : null"
      [attr.aria-invalid]="'aria-invalid' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-invalid'] : invalid ? 'true' : undefined"
      [attr.name]="'name' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['name'] : name"
      [attr.rows]="'rows' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['rows'] : rows"
      #valueField
      [value]="this.value()"
      (input)="this.value.set(valueField.value)"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    ></textarea>
  `,
})
export default class Textarea {
  readonly placeholder = input<string>();
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly required = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly invalid = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly name = input<string>();
  readonly rows = input<number, number | undefined>(4, {
    transform: (value) => (value === undefined ? 4 : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly value = model<string>("");
  readonly ufElement = viewChild<ElementRef<HTMLTextAreaElement>>("ufElement");
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=textarea.ts.map
