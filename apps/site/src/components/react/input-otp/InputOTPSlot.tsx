import { cx } from "../_unframework/cx";
import { scopeAttributes } from "../_unframework/scopeAttributes";
import { type InputOTPContext, InputOTPContextKey, InputOTPValueKey } from "./InputOTP";
import { cleanChar } from "./otp";
import {
  type ComponentPropsWithoutRef,
  type Ref,
  use,
  useEffect,
  useEffectEvent,
  useMemo,
  useRef,
  useState,
} from "react";

export interface InputOTPSlotProps {
  /** Index of the slot (0-based) */
  index: number;
  /** Whether to show an invalid state */
  invalid?: boolean;
}

export type InputOTPSlotAttributes = Omit<
  ComponentPropsWithoutRef<"input">,
  "index" | "invalid" | "children"
> & { ref?: Ref<HTMLDivElement> };

export default function InputOTPSlot({
  index,
  invalid = false,
  className,
  style,
  value: _value,
  onChange,
  onFocus,
  ref,
  ...attributes
}: InputOTPSlotProps & InputOTPSlotAttributes) {
  const empty = useMemo(() => "", []);
  const value = use(InputOTPValueKey) ?? refObject(empty);
  const alone = useMemo((): InputOTPContext | undefined => undefined, []);
  const otp = use(InputOTPContextKey) ?? refObject(alone);
  const [char, setChar] = useState(() => (value.value[index] ?? "").trim());
  const charRef = useRef(char);

  const watchedNext = useMemo(() => value.value[index] ?? "", [value, index]);
  const previousNext = useRef(watchedNext);
  const onNextChange = useEffectEvent((next: typeof watchedNext) => {
    charRef.current = next.trim();
    setChar(charRef.current);
  });
  useEffect(() => {
    const previous = previousNext.current;
    if (Object.is(previous, watchedNext)) return;
    previousNext.current = watchedNext;
    onNextChange(watchedNext);
  }, [watchedNext]);

  function sanitize() {
    charRef.current = cleanChar(charRef.current, otp.value?.pattern ?? "^[0-9]*$");
    setChar(charRef.current);
  }

  return (
    <div
      data-otp-slot-wrapper="true"
      className="group relative"
      {...scopeAttributes(attributes)}
      ref={ref}
    >
      <input
        type="text"
        inputMode="numeric"
        autoComplete="one-time-code"
        disabled={otp.value?.disabled ?? false}
        className={cx(
          "relative w-10 h-12 text-center text-lg font-medium",
          "bg-background border border-input rounded-md",
          "transition-all duration-150",
          "focus:z-10 focus:border-primary focus:ring-[3px] focus:ring-primary/10 focus:outline-none",
          "disabled:cursor-not-allowed disabled:opacity-50",
          invalid ? "border-destructive focus:border-destructive focus:ring-destructive/10" : null,
          className,
        )}
        data-otp-slot="true"
        data-otp-index={index}
        data-filled={char ? "true" : undefined}
        aria-label={`Digit ${index + 1}`}
        aria-invalid={invalid ? "true" : undefined}
        value={char}
        onChange={(event) => {
          charRef.current = event.target.value;
          setChar(charRef.current);
          sanitize();
          onChange?.(event);
        }}
        onFocus={(event) => {
          (event.target as HTMLInputElement).select();
          onFocus?.(event);
        }}
        style={style}
        {...restAttributes(attributes)}
      />
      {char === "" ? (
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none opacity-0 group-focus-within:opacity-100">
          <div className="w-px h-6 bg-foreground animate-pulse" />
        </div>
      ) : null}
    </div>
  );
}

/** What the consumer passes, but the scope attributes of its styled parents, which the root keeps. */
function restAttributes<T extends object>(props: T): T {
  const rest = { ...props };
  for (const key of Object.keys(rest)) {
    if (key.startsWith("data-uf-")) Reflect.deleteProperty(rest, key);
  }
  return rest;
}

/** A provided ref as its consumers read it: a `value` getter over the state. */
function refObject<T>(value: T): { readonly value: T } {
  return {
    get value() {
      return value;
    },
  };
}
//# sourceMappingURL=InputOTPSlot.tsx.map
