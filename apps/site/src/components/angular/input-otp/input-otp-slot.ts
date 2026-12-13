import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { type InputOTPContext, InputOTPContextKey, InputOTPValueKey } from "./input-otp";
import { cleanChar } from "./otp";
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

export interface InputOTPSlotProps {
  /** Index of the slot (0-based) */
  index: number;
  /** Whether to show an invalid state */
  invalid?: boolean;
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
  selector: "uf-input-otp-slot",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let index = this.index();
    @let invalid = this.invalid();
    @let otp = this.otp();
    @let char = this.char();
    <div data-otp-slot-wrapper="true" class="group relative" [ufScope]="this.host" #ufElement>
      <input
        type="text"
        inputmode="numeric"
        autocomplete="one-time-code"
        [attr.disabled]="'disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['disabled'] : otp.value?.disabled ?? false ? '' : null"
        class="relative w-10 h-12 text-center text-lg font-medium bg-background border border-input rounded-md transition-all duration-150 focus:z-10 focus:border-primary focus:ring-[3px] focus:ring-primary/10 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
        [class]="[invalid ? 'border-destructive focus:border-destructive focus:ring-destructive/10' : null, this.class()].join(' ')"
        data-otp-slot="true"
        [attr.data-otp-index]="'data-otp-index' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-otp-index'] : index"
        [attr.data-filled]="'data-filled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-filled'] : char ? 'true' : undefined"
        [attr.aria-label]="'aria-label' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-label'] : 'Digit ' + (index + 1)"
        [attr.aria-invalid]="'aria-invalid' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-invalid'] : invalid ? 'true' : undefined"
        #charField
        [value]="this.char()"
        (input)="this.char.set(charField.value); sanitize()"
        (focus)="onFocus($event)"
        [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
        [style]="this.style()"
      />
      @if (char === "") {
        <div
          class="absolute inset-0 z-10 flex items-center justify-center pointer-events-none opacity-0 group-focus-within:opacity-100"
        >
          <div class="w-px h-6 bg-foreground animate-pulse"></div>
        </div>
      }
    </div>
  `,
})
export default class InputOTPSlot implements OnInit {
  readonly index = input.required<number>();
  readonly invalid = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly empty = computed(() => "");
  private readonly value = computed(() =>
    untracked(
      () =>
        this.injector.get(InputOTPValueKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.empty),
    ),
  );
  private readonly alone = computed((): InputOTPContext | undefined => undefined);
  protected readonly otp = computed(() =>
    untracked(
      () =>
        this.injector.get(InputOTPContextKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.alone),
    ),
  );
  protected readonly char = linkedSignal(() =>
    untracked(() => (this.value().value[this.index()] ?? "").trim()),
  );

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.value();
    this.otp();
    this.char();

    const currentNext = computed(() => this.value().value[this.index()] ?? "");
    let lastNext = currentNext();
    effect(
      () => {
        const next = currentNext();
        if (Object.is(next, lastNext)) return;
        lastNext = next;
        untracked(() => {
          this.char.set(next.trim());
        });
      },
      { injector: this.injector },
    );
  }

  protected sanitize() {
    this.char.set(cleanChar(this.char(), this.otp().value?.pattern ?? "^[0-9]*$"));
  }

  protected onFocus(event: FocusEvent) {
    (event.target as HTMLInputElement).select();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=input-otp-slot.ts.map
