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

export type InputSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface InputProps {
  type?: InputType;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  /** Height, padding and text size, matching Button's. */
  size?: InputSize;
}

export interface InputModels {
  value?: string;
  onValueChange$?: QRL<(value: string) => void>;
  numberValue?: number;
  onNumberValueChange$?: QRL<(numberValue: number) => void>;
}

const classes = [
  "block w-full py-1 leading-tight align-middle",
  "bg-transparent border border-input rounded-md",
  "placeholder:text-muted-foreground",
  "transition-[color,border-color,box-shadow] duration-200 ease-in-out motion-reduce:transition-none",
  "focus:z-10 focus:border-ring focus:ring-[3px] focus:ring-ring/30 focus:outline-none",
  "aria-invalid:border-destructive-foreground focus:aria-invalid:border-destructive-foreground focus:aria-invalid:ring-destructive-foreground/20",
  "file:border-0 file:bg-transparent file:font-medium file:text-foreground",
  "disabled:cursor-not-allowed disabled:bg-input/50 disabled:opacity-50",
].join(" ");

const sizeStyles: Record<InputSize, string> = {
  xs: "h-7 px-2.5 text-xs",
  sm: "h-8 px-3 text-sm",
  default: "h-9 px-4 text-sm",
  lg: "h-10 px-4 text-base",
  xl: "h-11 px-5 text-base",
};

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
      | "size"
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
    size = "default",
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
            class={[classes, sizeStyles[size], className]}
            data-slot="input"
            data-size={size}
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
            class={[classes, sizeStyles[size], className]}
            data-slot="input"
            data-size={size}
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
