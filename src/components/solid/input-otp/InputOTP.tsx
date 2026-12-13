import { cx } from "../_unframework/cx";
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
  type ComponentProps,
  type JSX,
  Show,
  createContext,
  createMemo,
  createSignal,
  mergeProps,
  splitProps,
} from "solid-js";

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
  onComplete?: (value: string) => void;
}

export interface InputOTPModels {
  value?: string;
  onValueChange?: (value: string) => void;
}

export interface InputOTPSlots {
  children?: JSX.Element;
}

export const InputOTPValueKey = createContext<{ readonly value: string }>();

export const InputOTPContextKey = createContext<{ readonly value: InputOTPContext | undefined }>();

export default function InputOTP(
  rawProps: InputOTPProps &
    InputOTPEvents &
    InputOTPModels &
    InputOTPSlots &
    Omit<
      ComponentProps<"div">,
      | "maxLength"
      | "pattern"
      | "disabled"
      | "defaultValue"
      | "name"
      | "children"
      | "value"
      | "style"
      | "onInput"
      | "onKeyDown"
      | "onPaste"
    > & {
      style?: JSX.CSSProperties;
      onInput?: Extract<ComponentProps<"div">["onInput"], (event: never) => void>;
      onKeyDown?: Extract<ComponentProps<"div">["onKeyDown"], (event: never) => void>;
      onPaste?: Extract<ComponentProps<"div">["onPaste"], (event: never) => void>;
    },
) {
  const props = mergeProps(
    { pattern: "digits", disabled: false, defaultValue: "" } satisfies Partial<InputOTPProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "maxLength",
    "pattern",
    "disabled",
    "defaultValue",
    "name",
    "onComplete",
    "children",
    "value",
    "onValueChange",
    "class",
    "onInput",
    "onKeyDown",
    "onPaste",
  ]);

  const [localValue, setLocalValue] = createSignal<string>();
  const value = () => (props.value === undefined ? localValue() : props.value);

  function setValue(next: string) {
    setLocalValue(next);
    props.onValueChange?.(next);
  }

  const current = createMemo(() => value() ?? props.defaultValue);
  const source = createMemo(() => patternSource(props.pattern));
  const context = createMemo((): InputOTPContext | undefined => ({
    pattern: patternSource(props.pattern),
    disabled: props.disabled,
  }));

  function write(next: string) {
    setValue(next);
    if (next.length === props.maxLength && !next.includes(" ")) props.onComplete?.(next);
  }

  function onInput(event: Event) {
    const index = slotIndex(event.target);
    if (index < 0) return;
    const raw = event.target instanceof HTMLInputElement ? event.target.value : "";
    const char = cleanChar(raw, source());
    write(setChar(current(), index, char, props.maxLength));
    if (char !== "" && index < props.maxLength - 1) focusSlot(event.currentTarget, index + 1);
  }

  function onKeydown(event: KeyboardEvent) {
    const index = slotIndex(event.target);
    if (index < 0) return;
    const root = event.currentTarget;
    if (event.key === "Backspace" && (current()[index] ?? " ") === " " && index > 0) {
      write(setChar(current(), index - 1, "", props.maxLength));
      focusSlot(root, index - 1);
    } else if (event.key === "ArrowLeft" && index > 0) {
      focusSlot(root, index - 1);
    } else if (event.key === "ArrowRight" && index < otpSlots(root).length - 1) {
      focusSlot(root, index + 1);
    } else if (event.key === "Delete") {
      write(setChar(current(), index, "", props.maxLength));
    }
  }

  function onPaste(event: ClipboardEvent) {
    const index = Math.max(0, slotIndex(event.target));
    const next = pasteChars(
      current(),
      index,
      pastedText(event.clipboardData),
      source(),
      props.maxLength,
    );
    write(next);
    const empty = Array.from({ length: props.maxLength }, (_, i) => next[i] ?? " ").indexOf(" ");
    focusSlot(event.currentTarget, empty === -1 ? props.maxLength - 1 : empty);
  }

  return (
    <InputOTPValueKey.Provider
      value={{
        get value() {
          return current();
        },
      }}
    >
      <InputOTPContextKey.Provider
        value={{
          get value() {
            return context();
          },
        }}
      >
        <div
          role="presentation"
          class={cx(
            "flex items-center gap-2",
            props.disabled ? "opacity-50 cursor-not-allowed" : null,
            props.class,
          )}
          data-input-otp="true"
          data-disabled={props.disabled ? "true" : undefined}
          onInput={(event) => {
            onInput(event);
            props.onInput?.(event);
          }}
          onKeyDown={(event) => {
            onKeydown(event);
            props.onKeyDown?.(event);
          }}
          onPaste={(event) => {
            event.preventDefault();
            onPaste(event);
            props.onPaste?.(event);
          }}
          {...others}
        >
          <div role="group" aria-label="One-time password input" class="contents">
            {props.children}
          </div>
          <Show when={props.name}>
            {(name) => (
              <input
                type="hidden"
                name={name()}
                value={current().replace(/ /g, "")}
                data-otp-hidden-input="true"
              />
            )}
          </Show>
        </div>
      </InputOTPContextKey.Provider>
    </InputOTPValueKey.Provider>
  );
}
//# sourceMappingURL=InputOTP.tsx.map
