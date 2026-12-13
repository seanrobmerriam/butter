import { modelText } from "../_unframework/modelText";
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

export type InputType = "text" | "email" | "password" | "search" | "tel" | "url" | "number";

export interface InputProps {
  type?: InputType;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
}

export interface InputModels {
  value?: string;
  onValueChange$?: QRL<(value: string) => void>;
  numberValue?: number;
  onNumberValueChange$?: QRL<(numberValue: number) => void>;
}

const classes = [
  "block w-full h-9 px-4 py-2 text-sm leading-tight align-middle",
  "bg-transparent border border-input rounded-md",
  "placeholder:text-muted-foreground",
  "transition duration-300 ease-in-out",
  "focus:z-10 focus:border-primary focus:ring-[3px] focus:ring-primary/5 focus:outline-none",
  "aria-invalid:border-destructive focus:aria-invalid:border-destructive focus:aria-invalid:ring-destructive/10",
  "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
  "disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50",
].join(" ");

export default component$<
  InputProps &
    InputModels &
    Omit<
      PropsOf<"input">,
      | "type"
      | "placeholder"
      | "disabled"
      | "required"
      | "name"
      | "value"
      | "onValueChange$"
      | "numberValue"
      | "onNumberValueChange$"
      | "ref"
      | "class"
      | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    type = "text",
    placeholder,
    disabled = false,
    required = false,
    name,
    value: valueProp,
    onValueChange$,
    numberValue: numberValueProp,
    onNumberValueChange$,
    class: className,
    style,
    onInput$,
    ...attributes
  }) => {
    const valueLocal = useSignal<string>("");
    const value = useComputed$(() => (valueProp === undefined ? valueLocal.value : valueProp));

    const setValue = $(async (next: string) => {
      if (valueProp === undefined) valueLocal.value = next;
      await onValueChange$?.(next);
    });

    const numberValueLocal = useSignal<number>();
    const numberValue = useComputed$(() =>
      numberValueProp === undefined ? numberValueLocal.value : numberValueProp,
    );

    const setNumberValue = $(async (next: number) => {
      if (numberValueProp === undefined) numberValueLocal.value = next;
      await onNumberValueChange$?.(next);
    });

    const textType = useComputed$((): "text" | "email" | "password" | "search" | "tel" | "url" => {
      const current = type;
      return current === "number" ? "text" : current;
    });

    const currentValue = value.value;
    const currentNumberValue = numberValue.value;
    const numberValueInput = useSignal<HTMLInputElement>();

    return (
      <>
        {type === "number" ? (
          <input
            type="number"
            class={[classes, className]}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            name={name}
            ref={numberValueInput}
            value={modelText.shown(numberValueInput.value, currentNumberValue, { number: true })}
            onInput$={[
              $((_, element) => setNumberValue(modelText.read(element, { number: true }))),
              onInput$,
            ]}
            style={style}
            {...attributes}
          />
        ) : (
          <input
            type={textType.value}
            class={[classes, className]}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            name={name}
            value={currentValue}
            onInput$={[$((_, element) => setValue(element.value)), onInput$]}
            style={style}
            {...attributes}
          />
        )}
      </>
    );
  },
);
//# sourceMappingURL=Input.tsx.map
