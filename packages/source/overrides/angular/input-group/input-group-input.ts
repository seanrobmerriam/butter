import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { modelText } from "../_unframework/modelText";
import { writeModelText } from "../_unframework/writeModelText";
import { Component, ElementRef, computed, inject, input, model, viewChild } from "@angular/core";

export type InputGroupInputType =
  | "text"
  | "email"
  | "password"
  | "search"
  | "tel"
  | "url"
  | "number";

export interface InputGroupInputProps {
  type?: InputGroupInputType;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
}

@Component({
  selector: "uf-input-group-input",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let type = this.type();
    @let placeholder = this.placeholder();
    @let disabled = this.disabled();
    @let required = this.required();
    @let name = this.name();
    @let textType = this.textType();
    @if (type === "number") {
      <input
        type="number"
        class="flex-1 min-w-0 h-9 px-3 py-2 text-sm bg-transparent placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
        [class]="this.class()"
        [attr.placeholder]="placeholder"
        [attr.disabled]="disabled ? '' : null"
        [attr.required]="required ? '' : null"
        [attr.name]="name"
        data-slot="input-group-control"
        #numberValueField
        [value]="modelText(numberValueField, this.numberValue(), { number: true })"
        (input)="writeModelText(this.numberValue, numberValueField, { number: true })"
        [style]="this.style()"
        [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
        [ufScope]="this.host"
        #ufElement
      />
    } @else {
      <input
        [attr.type]="textType"
        class="flex-1 min-w-0 h-9 px-3 py-2 text-sm bg-transparent placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
        [class]="this.class()"
        [attr.placeholder]="placeholder"
        [attr.disabled]="disabled ? '' : null"
        [attr.required]="required ? '' : null"
        [attr.name]="name"
        data-slot="input-group-control"
        #valueField
        [value]="this.value()"
        (input)="this.value.set(valueField.value)"
        [style]="this.style()"
        [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
        [ufScope]="this.host"
        #ufElement
      />
    }
  `,
})
export default class InputGroupInput {
  readonly type = input<InputGroupInputType, InputGroupInputType | undefined>("text", {
    transform: (value) => (value === undefined ? "text" : value),
  });
  readonly placeholder = input<string>();
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly required = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly name = input<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly value = model<string>("");
  readonly numberValue = model<number>();
  protected readonly textType = computed(
    (): "text" | "email" | "password" | "search" | "tel" | "url" => {
      const current = this.type();
      return current === "number" ? "text" : current;
    },
  );
  protected readonly modelText = modelText;
  protected readonly writeModelText = writeModelText;
  readonly ufElement = viewChild<ElementRef<HTMLInputElement>>("ufElement");
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=input-group-input.ts.map
