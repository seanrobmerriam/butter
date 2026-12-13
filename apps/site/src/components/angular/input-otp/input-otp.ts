import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import {
  cleanChar,
  focusSlot,
  otpSlots,
  pasteChars,
  pastedText,
  patternSource,
  setChar,
  slotIndex,
} from "./otp";
import {
  Component,
  ElementRef,
  InjectionToken,
  computed,
  inject,
  input,
  model,
  output,
  viewChild,
} from "@angular/core";

export interface InputOTPContext {
  /** The regex source each character must match. */
  pattern: string;
  disabled: boolean;
}

export interface InputOTPProps {
  /** Maximum length of the OTP (number of slots) */
  maxLength: number;
  /** "digits", "alphanumeric", or a regex of your own (default: digits) */
  pattern?: string;
  disabled?: boolean;
  /** Initial value, when `v-model:value` isn't bound. */
  defaultValue?: string;
  /** Name attribute for form submission */
  name?: string;
}

export const InputOTPValueKey = new InjectionToken<{ readonly value: string }>(
  "astroaccess.input-otp.value",
);

export const InputOTPContextKey = new InjectionToken<{
  readonly value: InputOTPContext | undefined;
}>("astroaccess.input-otp.context");

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-input-otp",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    { provide: InputOTPValueKey, useFactory: () => refObject(inject(InputOTP).current) },
    { provide: InputOTPContextKey, useFactory: () => refObject(inject(InputOTP).context) },
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let disabled = this.disabled();
    @let name = this.name();
    @let current = this.current();
    <div
      role="presentation"
      class="flex items-center gap-2"
      [class]="[disabled ? 'opacity-50 cursor-not-allowed' : null, this.class()].join(' ')"
      data-input-otp="true"
      [attr.data-disabled]="'data-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-disabled'] : disabled ? 'true' : undefined"
      (input)="onInput($event)"
      (keydown)="onKeydown($event)"
      (paste)="onPaste_1($event)"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <div role="group" aria-label="One-time password input" class="contents">
        <ng-content />
      </div>
      @if (name) {
        <input
          type="hidden"
          [attr.name]="name"
          [attr.value]="current.replace(/ /g, '')"
          data-otp-hidden-input="true"
        />
      }
    </div>
  `,
})
export default class InputOTP {
  readonly maxLength = input.required<number>();
  readonly pattern = input<string, string | undefined>("digits", {
    transform: (value) => (value === undefined ? "digits" : value),
  });
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly defaultValue = input<string, string | undefined>("", {
    transform: (value) => (value === undefined ? "" : value),
  });
  readonly name = input<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly value = model<string>();
  readonly complete = output<string>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  readonly current = computed(() => this.value() ?? this.defaultValue());
  private readonly source = computed(() => patternSource(this.pattern()));
  readonly context = computed((): InputOTPContext | undefined => ({
    pattern: patternSource(this.pattern()),
    disabled: this.disabled(),
  }));

  private write(next: string) {
    this.value.set(next);
    if (next.length === this.maxLength() && !next.includes(" ")) this.complete.emit(next);
  }

  protected onInput(event: Event) {
    const index = slotIndex(event.target);
    if (index < 0) return;
    const raw = event.target instanceof HTMLInputElement ? event.target.value : "";
    const char = cleanChar(raw, this.source());
    this.write(setChar(this.current(), index, char, this.maxLength()));
    if (char !== "" && index < this.maxLength() - 1) focusSlot(event.currentTarget, index + 1);
  }

  protected onKeydown(event: KeyboardEvent) {
    const index = slotIndex(event.target);
    if (index < 0) return;
    const root = event.currentTarget;
    if (event.key === "Backspace" && (this.current()[index] ?? " ") === " " && index > 0) {
      this.write(setChar(this.current(), index - 1, "", this.maxLength()));
      focusSlot(root, index - 1);
    } else if (event.key === "ArrowLeft" && index > 0) {
      focusSlot(root, index - 1);
    } else if (event.key === "ArrowRight" && index < otpSlots(root).length - 1) {
      focusSlot(root, index + 1);
    } else if (event.key === "Delete") {
      this.write(setChar(this.current(), index, "", this.maxLength()));
    }
  }

  private onPaste(event: ClipboardEvent) {
    const index = Math.max(0, slotIndex(event.target));
    const next = pasteChars(
      this.current(),
      index,
      pastedText(event.clipboardData),
      this.source(),
      this.maxLength(),
    );
    this.write(next);
    const empty = Array.from({ length: this.maxLength() }, (_, i) => next[i] ?? " ").indexOf(" ");
    focusSlot(event.currentTarget, empty === -1 ? this.maxLength() - 1 : empty);
  }

  protected onPaste_1(event: ClipboardEvent) {
    event.preventDefault();
    this.onPaste(event);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=input-otp.ts.map
