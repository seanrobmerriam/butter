import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { modelText } from "../_unframework/modelText";
import { writeModelText } from "../_unframework/writeModelText";
import { atLimit, stepValue } from "./step";
import { Component, ElementRef, computed, inject, input, model, viewChild } from "@angular/core";

export interface NumberInputProps {
  name?: string;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
}

const buttonClasses =
  "flex w-8 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";

@Component({
  selector: "uf-number-input",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let name = this.name();
    @let min = this.min();
    @let max = this.max();
    @let step = this.step();
    @let disabled = this.disabled();
    @let atMin = this.atMin();
    @let atMax = this.atMax();
    <div
      class="flex h-9 w-fit items-stretch overflow-hidden rounded-md border border-input transition duration-300 ease-in-out focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/5"
      [class]="[disabled ? 'pointer-events-none cursor-not-allowed bg-input/50 opacity-50' : null, this.class()].join(' ')"
      data-number-input="true"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <button
        type="button"
        aria-label="Decrease"
        tabindex="-1"
        class="border-r border-input"
        [class]="buttonClasses"
        [attr.disabled]="disabled || atMin ? '' : null"
        data-number-input-decrement="true"
        (click)="stepBy(-1)"
      >
        <svg
          class="size-3.5"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M5 12h14" />
        </svg>
      </button>
      <input
        type="number"
        class="w-16 bg-transparent text-center text-sm outline-none [appearance:textfield] [&amp;::-webkit-inner-spin-button]:appearance-none [&amp;::-webkit-outer-spin-button]:appearance-none"
        [attr.name]="name"
        [attr.min]="min"
        [attr.max]="max"
        [attr.step]="step"
        [attr.disabled]="disabled ? '' : null"
        data-number-input-field="true"
        #valueField
        [value]="modelText(valueField, this.value(), { number: true })"
        (input)="writeModelText(this.value, valueField, { number: true })"
      />
      <button
        type="button"
        aria-label="Increase"
        tabindex="-1"
        class="border-l border-input"
        [class]="buttonClasses"
        [attr.disabled]="disabled || atMax ? '' : null"
        data-number-input-increment="true"
        (click)="stepBy(1)"
      >
        <svg
          class="size-3.5"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
    </div>
  `,
})
export default class NumberInput {
  readonly name = input<string>();
  readonly min = input<number>();
  readonly max = input<number>();
  readonly step = input<number, number | undefined>(1, {
    transform: (value) => (value === undefined ? 1 : value),
  });
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly value = model<number>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly atMin = computed(() => atLimit(this.value(), this.min(), -1));
  protected readonly atMax = computed(() => atLimit(this.value(), this.max(), 1));
  protected readonly buttonClasses = buttonClasses;
  protected readonly modelText = modelText;
  protected readonly writeModelText = writeModelText;

  protected stepBy(direction: 1 | -1) {
    this.value.set(stepValue(this.value(), direction * this.step(), this.min(), this.max()));
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=number-input.ts.map
