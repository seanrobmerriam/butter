import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import {
  Component,
  ElementRef,
  InjectionToken,
  computed,
  inject,
  input,
  model,
  viewChild,
} from "@angular/core";

export interface RadioGroupContext {
  name: string;
  disabled: boolean;
}

export interface RadioGroupProps {
  name: string;
  /** The option checked at first, when `v-model:value` isn't bound. */
  defaultValue?: string;
  disabled?: boolean;
  required?: boolean;
  orientation?: "horizontal" | "vertical";
}

export const RadioGroupValueKey = new InjectionToken<{ readonly value: string }>(
  "astroaccess.radio-group.value",
);

export const RadioGroupContextKey = new InjectionToken<{
  readonly value: RadioGroupContext | undefined;
}>("astroaccess.radio-group.context");

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-radio-group",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    { provide: RadioGroupValueKey, useFactory: () => refObject(inject(RadioGroup).checked) },
    { provide: RadioGroupContextKey, useFactory: () => refObject(inject(RadioGroup).context) },
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let disabled = this.disabled();
    @let required = this.required();
    @let orientation = this.orientation();
    <div
      role="radiogroup"
      [attr.aria-required]="'aria-required' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-required'] : required ? 'true' : 'false'"
      [attr.aria-orientation]="'aria-orientation' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-orientation'] : orientation"
      data-radio-group="true"
      [attr.data-disabled]="'data-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-disabled'] : disabled ? 'true' : undefined"
      class="grid gap-2"
      [class]="[orientation === 'horizontal' ? 'grid-flow-col auto-cols-max' : null, this.class()].join(' ')"
      (change)="onChange($event)"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </div>
  `,
})
export default class RadioGroup {
  readonly name = input.required<string>();
  readonly defaultValue = input<string, string | undefined>("", {
    transform: (value) => (value === undefined ? "" : value),
  });
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly required = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly orientation = input<"horizontal" | "vertical", "horizontal" | "vertical" | undefined>(
    "vertical",
    { transform: (value) => (value === undefined ? "vertical" : value) },
  );
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly value = model<string>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  readonly checked = computed(() => this.value() ?? this.defaultValue());
  readonly context = computed((): RadioGroupContext | undefined => ({
    name: this.name(),
    disabled: this.disabled(),
  }));

  protected onChange(event: Event) {
    const target = event.target;
    if (
      target instanceof HTMLInputElement &&
      target.type === "radio" &&
      target.name === this.name()
    )
      this.value.set(target.value);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=radio-group.ts.map
