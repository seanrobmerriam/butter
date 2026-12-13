import { scopeAttributes } from "../_unframework/scopeAttributes";
import { type InputOTPContext, InputOTPContextKey, InputOTPValueKey } from "./InputOTP";
import { cleanChar } from "./otp";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type Signal,
  component$,
  useComputed$,
  useContext,
  useSignal,
  useTask$,
} from "@qwik.dev/core";

export interface InputOTPSlotProps {
  /** Index of the slot (0-based) */
  index: number;
  /** Whether to show an invalid state */
  invalid?: boolean;
}

export default component$<
  InputOTPSlotProps &
    Omit<PropsOf<"input">, "index" | "invalid" | "class" | "style" | "ref"> & {
      class?: ClassList;
      style?: CSSProperties;
      ref?: Signal<Element | undefined>;
    }
>(({ index, invalid = false, class: className, style, onInput$, onFocus$, ref, ...attributes }) => {
  const empty = useComputed$(() => "");
  const value = useContext(InputOTPValueKey, (provided?) =>
    provided === undefined ? empty : provided,
  );
  const alone = useComputed$((): InputOTPContext | undefined => undefined);
  const otp = useContext(InputOTPContextKey, (provided?) =>
    provided === undefined ? alone : provided,
  );
  const char = useSignal((value.value[index] ?? "").trim());

  const nextSource = useComputed$(() => value.value[index] ?? "");
  const previousNext = useSignal(() => nextSource.value);
  useTask$(
    ({ track }) => {
      const next = track(nextSource);
      if (Object.is(next, previousNext.value)) return;
      previousNext.value = next;
      char.value = next.trim();
    },
    { deferUpdates: false },
  );

  const sanitize = $(() => {
    char.value = cleanChar(char.value, otp.value?.pattern ?? "^[0-9]*$");
  });

  const currentChar = char.value;

  return (
    <div
      data-otp-slot-wrapper="true"
      class="group relative"
      {...scopeAttributes(attributes)}
      ref={ref}
    >
      <input
        type="text"
        inputMode="numeric"
        autocomplete="one-time-code"
        disabled={otp.value?.disabled ?? false}
        class={[
          "relative w-10 h-12 text-center text-lg font-medium",
          "bg-background border border-input rounded-md",
          "transition-all duration-150",
          "focus:z-10 focus:border-primary focus:ring-[3px] focus:ring-primary/10 focus:outline-none",
          "disabled:cursor-not-allowed disabled:opacity-50",
          invalid ? "border-destructive focus:border-destructive focus:ring-destructive/10" : null,
          className,
        ]}
        data-otp-slot="true"
        data-otp-index={index}
        data-filled={char.value ? "true" : undefined}
        aria-label={`Digit ${index + 1}`}
        aria-invalid={invalid ? "true" : undefined}
        value={currentChar}
        onInput$={[$((_, element) => (char.value = element.value)), $(() => sanitize()), onInput$]}
        onFocus$={[$((event: FocusEvent) => (event.target as HTMLInputElement).select()), onFocus$]}
        style={style}
        {...restAttributes(attributes)}
      />
      {char.value === "" ? (
        <div class="absolute inset-0 z-10 flex items-center justify-center pointer-events-none opacity-0 group-focus-within:opacity-100">
          <div class="w-px h-6 bg-foreground animate-pulse" />
        </div>
      ) : null}
    </div>
  );
});

/** What the consumer passes, but the scope attributes its root keeps. */
function restAttributes(attributes: PropsOf<"input">): PropsOf<"input"> {
  return Object.fromEntries(
    Object.entries(attributes).filter(([key]) => !key.startsWith("data-uf-")),
  );
}
//# sourceMappingURL=InputOTPSlot.tsx.map
