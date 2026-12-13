import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { type RadioGroupContext, RadioGroupContextKey, RadioGroupValueKey } from "./radio-group";
import {
  Component,
  ElementRef,
  Injector,
  type OnInit,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  untracked,
  viewChild,
} from "@angular/core";

export interface RadioGroupItemProps {
  value: string;
  /** Group name for standalone use outside a RadioGroup (which sets it automatically). */
  name?: string;
  disabled?: boolean;
}

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-radio-group-item",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let value = this.value();
    @let name = this.name();
    @let group = this.group();
    @let isDisabled = this.isDisabled();
    <label
      class="aspect-square size-4 shrink-0 rounded-full border border-input cursor-pointer ring-offset-background transition-colors focus-within:outline-none focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 has-[:checked]:border-primary"
      data-radio-group-item="true"
      [attr.data-disabled]="'data-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-disabled'] : isDisabled ? 'true' : undefined"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <input
        type="radio"
        [attr.name]="group.value?.name ?? name ?? ''"
        [attr.value]="value"
        [attr.disabled]="isDisabled ? '' : null"
        class="peer sr-only"
        [checked]="this.picked() === value"
        (change)="this.picked.set(value)"
      />
      <span
        class="flex items-center justify-center size-full rounded-full after:content-[''] after:block after:size-2 after:rounded-full after:bg-primary after:scale-0 after:transition-transform peer-checked:after:scale-100"
      ></span>
    </label>
  `,
})
export default class RadioGroupItem implements OnInit {
  readonly value = input.required<string>();
  readonly name = input<string>();
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLLabelElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly none = computed(() => "");
  private readonly groupValue = computed(() =>
    untracked(
      () =>
        this.injector.get(RadioGroupValueKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.none),
    ),
  );
  private readonly alone = computed((): RadioGroupContext | undefined => undefined);
  protected readonly group = computed(() =>
    untracked(
      () =>
        this.injector.get(RadioGroupContextKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.alone),
    ),
  );
  protected readonly picked = linkedSignal(() => untracked(() => this.groupValue().value));
  protected readonly isDisabled = computed(
    () => this.disabled() || (this.group().value?.disabled ?? false),
  );

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.groupValue();
    this.group();
    this.picked();

    const currentNext = computed(() => this.groupValue().value);
    let lastNext = currentNext();
    effect(
      () => {
        const next = currentNext();
        if (Object.is(next, lastNext)) return;
        lastNext = next;
        untracked(() => {
          this.picked.set(next);
        });
      },
      { injector: this.injector },
    );
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=radio-group-item.ts.map
