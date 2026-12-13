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
  type ClipboardEvent,
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type ReactNode,
  type SyntheticEvent,
  createContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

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
  onValueChange?: (value: string | undefined) => void;
}

export interface InputOTPSlots {
  children?: ReactNode;
}

export type InputOTPAttributes = Omit<
  ComponentPropsWithRef<"div">,
  | "maxLength"
  | "pattern"
  | "disabled"
  | "defaultValue"
  | "name"
  | "onComplete"
  | "value"
  | "onValueChange"
  | "children"
>;

export const InputOTPValueKey = createContext<{ readonly value: string } | undefined>(undefined);

export const InputOTPContextKey = createContext<
  { readonly value: InputOTPContext | undefined } | undefined
>(undefined);

export default function InputOTP({
  maxLength,
  pattern = "digits",
  disabled = false,
  defaultValue = "",
  name,
  onComplete,
  value: valueProp,
  onValueChange,
  children,
  className,
  style,
  onInput: onInput_1,
  onKeyDown,
  onPaste: onPaste_1,
  ...attributes
}: InputOTPProps & InputOTPEvents & InputOTPModels & InputOTPSlots & InputOTPAttributes) {
  const [localValue, setLocalValue] = useState<{ value: string | undefined }>({ value: undefined });
  const value = valueProp === undefined ? localValue.value : valueProp;
  const valueRef = useRef(value);

  useLayoutEffect(() => {
    valueRef.current = value;
  });

  const current = useMemo(() => value ?? defaultValue, [value, defaultValue]);

  function currentCurrent() {
    return valueRef.current ?? defaultValue;
  }

  function currentSource() {
    return patternSource(pattern);
  }

  const inputOTPValueValue = refObject(current);
  const context = useMemo(
    (): InputOTPContext | undefined => ({ pattern: patternSource(pattern), disabled }),
    [pattern, disabled],
  );
  const inputOTPContextValue = refObject(context);

  function write(next: string) {
    valueRef.current = next;
    setLocalValue({ value: valueRef.current });
    onValueChange?.(valueRef.current);
    if (next.length === maxLength && !next.includes(" ")) onComplete?.(next);
  }

  function onInput(event: SyntheticEvent) {
    const index = slotIndex(event.target);
    if (index < 0) return;
    const raw = event.target instanceof HTMLInputElement ? event.target.value : "";
    const char = cleanChar(raw, currentSource());
    write(setChar(currentCurrent(), index, char, maxLength));
    if (char !== "" && index < maxLength - 1) focusSlot(event.currentTarget, index + 1);
  }

  function onKeydown(event: KeyboardEvent) {
    const index = slotIndex(event.target);
    if (index < 0) return;
    const root = event.currentTarget;
    if (event.key === "Backspace" && (currentCurrent()[index] ?? " ") === " " && index > 0) {
      write(setChar(currentCurrent(), index - 1, "", maxLength));
      focusSlot(root, index - 1);
    } else if (event.key === "ArrowLeft" && index > 0) {
      focusSlot(root, index - 1);
    } else if (event.key === "ArrowRight" && index < otpSlots(root).length - 1) {
      focusSlot(root, index + 1);
    } else if (event.key === "Delete") {
      write(setChar(currentCurrent(), index, "", maxLength));
    }
  }

  function onPaste(event: ClipboardEvent) {
    const index = Math.max(0, slotIndex(event.target));
    const next = pasteChars(
      currentCurrent(),
      index,
      pastedText(event.clipboardData),
      currentSource(),
      maxLength,
    );
    write(next);
    const empty = Array.from({ length: maxLength }, (_, i) => next[i] ?? " ").indexOf(" ");
    focusSlot(event.currentTarget, empty === -1 ? maxLength - 1 : empty);
  }

  return (
    <InputOTPValueKey value={inputOTPValueValue}>
      <InputOTPContextKey value={inputOTPContextValue}>
        <div
          role="presentation"
          className={cx(
            "flex items-center gap-2",
            disabled ? "opacity-50 cursor-not-allowed" : null,
            className,
          )}
          data-input-otp="true"
          data-disabled={disabled ? "true" : undefined}
          onInput={(event) => {
            onInput(event);
            onInput_1?.(event);
          }}
          onKeyDown={(event) => {
            onKeydown(event);
            onKeyDown?.(event);
          }}
          onPaste={(event) => {
            event.preventDefault();
            onPaste(event);
            onPaste_1?.(event);
          }}
          style={style}
          {...attributes}
        >
          <div role="group" aria-label="One-time password input" className="contents">
            {children}
          </div>
          {name ? (
            <input
              type="hidden"
              name={name}
              value={current.replace(/ /g, "")}
              data-otp-hidden-input="true"
            />
          ) : null}
        </div>
      </InputOTPContextKey>
    </InputOTPValueKey>
  );
}

/** A provided ref as its consumers read it: a `value` getter over the state. */
function refObject<T>(value: T): { readonly value: T } {
  return {
    get value() {
      return value;
    },
  };
}
//# sourceMappingURL=InputOTP.tsx.map
