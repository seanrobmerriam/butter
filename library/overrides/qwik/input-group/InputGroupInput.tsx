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

export type InputGroupInputType =
  | "text"
  | "email"
  | "password"
  | "search"
  | "tel"
  | "url"
  | "number";

export interface InputGroupInputProps {
  type?: InputGroupInputType;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
}

export interface InputGroupInputModels {
  value?: string;
  onValueChange$?: QRL<(value: string) => void>;
  numberValue?: number;
  onNumberValueChange$?: QRL<(numberValue: number) => void>;
}

export default component$<
  InputGroupInputProps &
    InputGroupInputModels &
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
            class={[
              "flex-1 min-w-0 h-9 px-3 py-2 text-sm bg-transparent placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
              className,
            ]}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            name={name}
            data-slot="input-group-control"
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
            class={[
              "flex-1 min-w-0 h-9 px-3 py-2 text-sm bg-transparent placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
              className,
            ]}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            name={name}
            data-slot="input-group-control"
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
//# sourceMappingURL=InputGroupInput.tsx.map
