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
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type QRL,
  type ReadonlySignal,
  Slot,
  component$,
  createContextId,
  useComputed$,
  useContextProvider,
  useSignal,
} from "@qwik.dev/core";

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

export interface InputOTPEvents {
  onComplete$?: QRL<(value: string) => void>;
}

export interface InputOTPModels {
  value?: string;
  onValueChange$?: QRL<(value: string) => void>;
}

export const InputOTPValueKey = createContextId<ReadonlySignal<string>>(
  "astroaccess.input-otp.value",
);
export const InputOTPContextKey = createContextId<ReadonlySignal<InputOTPContext | undefined>>(
  "astroaccess.input-otp.context",
);

export default component$<
  InputOTPProps &
    InputOTPEvents &
    InputOTPModels &
    Omit<
      PropsOf<"div">,
      | "maxLength"
      | "pattern"
      | "disabled"
      | "defaultValue"
      | "name"
      | "onComplete$"
      | "value"
      | "onValueChange$"
      | "class"
      | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    maxLength,
    pattern = "digits",
    disabled = false,
    defaultValue = "",
    name,
    onComplete$,
    value: valueProp,
    onValueChange$,
    class: className,
    style,
    onInput$,
    onKeyDown$,
    onPaste$,
    ...attributes
  }) => {
    const valueLocal = useSignal<string>();
    const value = useComputed$(() => (valueProp === undefined ? valueLocal.value : valueProp));

    const setValue = $(async (next: string) => {
      if (valueProp === undefined) valueLocal.value = next;
      await onValueChange$?.(next);
    });

    const current = useComputed$(() => value.value ?? defaultValue);
    const source = useComputed$(() => patternSource(pattern));

    useContextProvider(InputOTPValueKey, current);

    const context = useComputed$((): InputOTPContext | undefined => ({
      pattern: patternSource(pattern),
      disabled,
    }));

    useContextProvider(InputOTPContextKey, context);

    const write = $(async (next: string) => {
      await setValue(next);
      if (next.length === maxLength && !next.includes(" ")) onComplete$?.(next);
    });

    const onInput = $(async (event: Event, element: Element) => {
      const index = slotIndex(event.target);
      if (index < 0) return;
      const raw = event.target instanceof HTMLInputElement ? event.target.value : "";
      const char = cleanChar(raw, source.value);
      await write(setChar(current.value, index, char, maxLength));
      if (char !== "" && index < maxLength - 1) focusSlot(element, index + 1);
    });

    const onKeydown = $(async (event: KeyboardEvent, element: Element) => {
      const index = slotIndex(event.target);
      if (index < 0) return;
      const root = element;
      if (event.key === "Backspace" && (current.value[index] ?? " ") === " " && index > 0) {
        await write(setChar(current.value, index - 1, "", maxLength));
        focusSlot(root, index - 1);
      } else if (event.key === "ArrowLeft" && index > 0) {
        focusSlot(root, index - 1);
      } else if (event.key === "ArrowRight" && index < otpSlots(root).length - 1) {
        focusSlot(root, index + 1);
      } else if (event.key === "Delete") {
        await write(setChar(current.value, index, "", maxLength));
      }
    });

    const onPaste = $(async (event: ClipboardEvent, element: Element) => {
      const index = Math.max(0, slotIndex(event.target));
      const next = pasteChars(
        current.value,
        index,
        pastedText(event.clipboardData),
        source.value,
        maxLength,
      );
      await write(next);
      const empty = Array.from({ length: maxLength }, (_, i) => next[i] ?? " ").indexOf(" ");
      focusSlot(element, empty === -1 ? maxLength - 1 : empty);
    });

    return (
      <div
        role="presentation"
        class={[
          "flex items-center gap-2",
          disabled ? "opacity-50 cursor-not-allowed" : null,
          className,
        ]}
        data-input-otp="true"
        data-disabled={disabled ? "true" : undefined}
        onInput$={[$((event: InputEvent, element: Element) => onInput(event, element)), onInput$]}
        onKeyDown$={[
          $((event: KeyboardEvent, element: Element) => onKeydown(event, element)),
          onKeyDown$,
        ]}
        preventdefault:paste
        onPaste$={[
          $(async (event: ClipboardEvent, element: Element) => {
            await onPaste(event, element);
          }),
          onPaste$,
        ]}
        style={style}
        {...attributes}
      >
        <div role="group" aria-label="One-time password input" class="contents">
          <Slot />
        </div>
        {name ? (
          <input
            type="hidden"
            name={name}
            value={current.value.replace(/ /g, "")}
            data-otp-hidden-input="true"
          />
        ) : null}
      </div>
    );
  },
);
//# sourceMappingURL=InputOTP.tsx.map
