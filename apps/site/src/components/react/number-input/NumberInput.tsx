import { cx } from "../_unframework/cx";
import { useModelText } from "../_unframework/useModelText";
import { atLimit, stepValue } from "./step";
import { type ComponentPropsWithRef, useLayoutEffect, useMemo, useRef, useState } from "react";

export interface NumberInputProps {
  name?: string;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
}

export interface NumberInputModels {
  value?: number;
  onValueChange?: (value: number | undefined) => void;
}

export type NumberInputAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "name" | "min" | "max" | "step" | "disabled" | "value" | "onValueChange" | "children"
>;

const buttonClasses =
  "flex w-8 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";

export default function NumberInput({
  name,
  min,
  max,
  step = 1,
  disabled = false,
  value: valueProp,
  onValueChange,
  className,
  style,
  ...attributes
}: NumberInputProps & NumberInputModels & NumberInputAttributes) {
  const [localValue, setLocalValue] = useState<{ value: number | undefined }>({ value: undefined });
  const value = valueProp === undefined ? localValue.value : valueProp;
  const valueRef = useRef(value);

  useLayoutEffect(() => {
    valueRef.current = value;
  });

  const atMin = useMemo(() => atLimit(value, min, -1), [value, min]);
  const atMax = useMemo(() => atLimit(value, max, 1), [value, max]);

  function stepBy(direction: 1 | -1) {
    valueRef.current = stepValue(valueRef.current, direction * step, min, max);
    setLocalValue({ value: valueRef.current });
    onValueChange?.(valueRef.current);
  }

  const valueField = useModelText(
    value,
    (value_1) => {
      valueRef.current = value_1;
      setLocalValue({ value: valueRef.current });
      onValueChange?.(valueRef.current);
    },
    { number: true },
  );

  return (
    <div
      className={cx(
        "flex h-9 w-fit items-stretch overflow-hidden rounded-md border border-input",
        "transition duration-300 ease-in-out",
        "focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/5",
        disabled ? "pointer-events-none cursor-not-allowed bg-input/50 opacity-50" : null,
        className,
      )}
      data-number-input="true"
      style={style}
      {...attributes}
    >
      <button
        type="button"
        aria-label="Decrease"
        tabIndex={-1}
        className={cx(buttonClasses, "border-r border-input")}
        disabled={disabled || atMin}
        data-number-input-decrement="true"
        onClick={() => stepBy(-1)}
      >
        <svg
          className="size-3.5"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 12h14" />
        </svg>
      </button>
      <input
        type="number"
        className={
          "w-16 bg-transparent text-center text-sm outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        }
        name={name}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        data-number-input-field="true"
        {...valueField}
      />
      <button
        type="button"
        aria-label="Increase"
        tabIndex={-1}
        className={cx(buttonClasses, "border-l border-input")}
        disabled={disabled || atMax}
        data-number-input-increment="true"
        onClick={() => stepBy(1)}
      >
        <svg
          className="size-3.5"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
    </div>
  );
}
//# sourceMappingURL=NumberInput.tsx.map
