import { cx } from "../_unframework/cx";
import { modelText } from "../_unframework/modelText";
import { atLimit, stepValue } from "./step";
import {
  type ComponentProps,
  type JSX,
  createMemo,
  createSignal,
  mergeProps,
  splitProps,
  untrack,
} from "solid-js";

export interface NumberInputProps {
  name?: string;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
}

export interface NumberInputModels {
  value?: number;
  onValueChange?: (value: number) => void;
}

const buttonClasses =
  "flex w-8 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";

export default function NumberInput(
  rawProps: NumberInputProps &
    NumberInputModels &
    Omit<
      ComponentProps<"div">,
      "name" | "min" | "max" | "step" | "disabled" | "value" | "style"
    > & { style?: JSX.CSSProperties },
) {
  const props = mergeProps(
    { step: 1, disabled: false } satisfies Partial<NumberInputProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "name",
    "min",
    "max",
    "step",
    "disabled",
    "value",
    "onValueChange",
    "class",
  ]);

  const [localValue, setLocalValue] = createSignal<number>();
  const value = () => (props.value === undefined ? localValue() : props.value);

  function setValue(next: number) {
    setLocalValue(next);
    props.onValueChange?.(next);
  }

  const atMin = createMemo(() => atLimit(value(), props.min, -1));
  const atMax = createMemo(() => atLimit(value(), props.max, 1));

  function stepBy(direction: 1 | -1) {
    setValue(stepValue(value(), direction * props.step, props.min, props.max));
  }

  return (
    <div
      class={cx(
        "flex h-9 w-fit items-stretch overflow-hidden rounded-md border border-input",
        "transition duration-300 ease-in-out",
        "focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/5",
        props.disabled ? "pointer-events-none cursor-not-allowed bg-input/50 opacity-50" : null,
        props.class,
      )}
      data-number-input="true"
      {...others}
    >
      <button
        type="button"
        aria-label="Decrease"
        tabindex="-1"
        class={cx(buttonClasses, "border-r border-input")}
        disabled={props.disabled || atMin()}
        data-number-input-decrement="true"
        onClick={() => stepBy(-1)}
      >
        <svg
          class="size-3.5"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M5 12h14" />
        </svg>
      </button>
      <input
        type="number"
        class={
          "w-16 bg-transparent text-center text-sm outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        }
        name={props.name}
        min={props.min}
        max={props.max}
        step={props.step}
        disabled={props.disabled}
        data-number-input-field="true"
        value={untrack(value) ?? ""}
        ref={modelText(value, setValue, { number: true })}
      />
      <button
        type="button"
        aria-label="Increase"
        tabindex="-1"
        class={cx(buttonClasses, "border-l border-input")}
        disabled={props.disabled || atMax()}
        data-number-input-increment="true"
        onClick={() => stepBy(1)}
      >
        <svg
          class="size-3.5"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>
    </div>
  );
}
//# sourceMappingURL=NumberInput.tsx.map
