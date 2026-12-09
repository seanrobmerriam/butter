import { modelText } from "../_unframework/modelText";
import { atLimit, stepValue } from "./step";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type QRL,
  component$,
  useComputed$,
  useSignal,
} from "@qwik.dev/core";

export interface NumberInputProps {
  name?: string;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
}

export interface NumberInputModels {
  value?: number;
  onValueChange$?: QRL<(value: number) => void>;
}

const buttonClasses =
  "flex w-8 shrink-0 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40";

export default component$<
  NumberInputProps &
    NumberInputModels &
    Omit<
      PropsOf<"div">,
      "name" | "min" | "max" | "step" | "disabled" | "value" | "onValueChange$" | "class" | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    name,
    min,
    max,
    step = 1,
    disabled = false,
    value: valueProp,
    onValueChange$,
    class: className,
    style,
    ...attributes
  }) => {
    const valueLocal = useSignal<number>();
    const value = useComputed$(() => (valueProp === undefined ? valueLocal.value : valueProp));

    const setValue = $(async (next: number) => {
      if (valueProp === undefined) valueLocal.value = next;
      await onValueChange$?.(next);
    });

    const atMin = useComputed$(() => atLimit(value.value, min, -1));
    const atMax = useComputed$(() => atLimit(value.value, max, 1));

    const stepBy = $(async (direction: 1 | -1) => {
      await setValue(stepValue(value.value, direction * step, min, max));
    });

    const currentValue = value.value;
    const valueInput = useSignal<HTMLInputElement>();

    return (
      <div
        class={[
          "flex h-9 w-fit items-stretch overflow-hidden rounded-md border border-input",
          "transition duration-300 ease-in-out",
          "focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/5",
          disabled ? "pointer-events-none cursor-not-allowed bg-input/50 opacity-50" : null,
          className,
        ]}
        data-number-input="true"
        style={style}
        {...attributes}
      >
        <button
          type="button"
          aria-label="Decrease"
          tabIndex={-1}
          class={[buttonClasses, "border-r border-input"]}
          disabled={disabled || atMin.value}
          data-number-input-decrement="true"
          onClick$={() => stepBy(-1)}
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
          name={name}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          data-number-input-field="true"
          ref={valueInput}
          value={modelText.shown(valueInput.value, currentValue, { number: true })}
          onInput$={(_, element) => setValue(modelText.read(element, { number: true }))}
        />
        <button
          type="button"
          aria-label="Increase"
          tabIndex={-1}
          class={[buttonClasses, "border-l border-input"]}
          disabled={disabled || atMax.value}
          data-number-input-increment="true"
          onClick$={() => stepBy(1)}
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
  },
);
//# sourceMappingURL=NumberInput.tsx.map
