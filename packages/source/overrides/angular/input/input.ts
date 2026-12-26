import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { modelText } from "../_unframework/modelText";
import { writeModelText } from "../_unframework/writeModelText";
import { Component, ElementRef, computed, inject, input, model, viewChild } from "@angular/core";

export type InputType = "text" | "email" | "password" | "search" | "tel" | "url" | "number";

export type InputSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface InputProps {
  type?: InputType;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  /** Height, padding and text size, matching Button's. */
  size?: InputSize;
}

const classes = [
  "block w-full py-1 leading-tight align-middle",
  "bg-transparent border border-input rounded-md",
  "placeholder:text-muted-foreground",
  "transition-[color,border-color,box-shadow] duration-200 ease-in-out motion-reduce:transition-none",
  "focus:z-10 focus:border-ring focus:ring-[3px] focus:ring-ring/30 focus:outline-none",
  "aria-invalid:border-destructive-foreground focus:aria-invalid:border-destructive-foreground focus:aria-invalid:ring-destructive-foreground/20",
  "file:border-0 file:bg-transparent file:font-medium file:text-foreground",
  "disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50",
].join(" ");

const sizeStyles: Record<InputSize, string> = {
  xs: "h-7 px-2.5 text-xs",
  sm: "h-8 px-3 text-sm",
  default: "h-9 px-4 text-sm",
  lg: "h-10 px-4 text-base",
  xl: "h-11 px-5 text-base",
};

@Component({
  selector: "uf-input",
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
        [class]="[classes, sizeStyles[this.size()], this.class()].join(' ')"
        data-slot="input"
        [attr.data-size]="size()"
        [attr.placeholder]="placeholder"
        [attr.disabled]="disabled ? '' : null"
        [attr.required]="required ? '' : null"
        [attr.name]="name"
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
        [class]="[classes, sizeStyles[this.size()], this.class()].join(' ')"
        data-slot="input"
        [attr.data-size]="size()"
        [attr.placeholder]="placeholder"
        [attr.disabled]="disabled ? '' : null"
        [attr.required]="required ? '' : null"
        [attr.name]="name"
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
export default class Input {
  readonly type = input<InputType, InputType | undefined>("text", {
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
  readonly size = input<InputSize, InputSize | undefined>("default", {
    transform: (value) => (value === undefined ? "default" : value),
  });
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
  protected readonly classes = classes;
  protected readonly sizeStyles = sizeStyles;
  protected readonly modelText = modelText;
  protected readonly writeModelText = writeModelText;
  readonly ufElement = viewChild<ElementRef<HTMLInputElement>>("ufElement");
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=input.ts.map
