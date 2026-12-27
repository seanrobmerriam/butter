import { cx } from "../_unframework/cx";
import { modelText } from "../_unframework/modelText";
import {
  type ComponentProps,
  type JSX,
  Show,
  createMemo,
  createSignal,
  mergeProps,
  splitProps,
  untrack,
} from "solid-js";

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
  onValueChange?: (value: string) => void;
  numberValue?: number;
  onNumberValueChange?: (value: number) => void;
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

export default function Input(
  rawProps: InputProps &
    InputModels &
    Omit<
      ComponentProps<"input">,
      | "type"
      | "placeholder"
      | "disabled"
      | "required"
      | "name"
      | "size"
      | "value"
      | "children"
      | "style"
      | "onInput"
    > & {
      style?: JSX.CSSProperties;
      onInput?: Extract<ComponentProps<"input">["onInput"], (event: never) => void>;
    },
) {
  const props = mergeProps(
    { type: "text", disabled: false, required: false, size: "default" } satisfies Partial<InputProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "type",
    "placeholder",
    "disabled",
    "required",
    "name",
    "size",
    "value",
    "numberValue",
    "onValueChange",
    "onNumberValueChange",
    "class",
    "onInput",
  ]);

  const [localValue, setLocalValue] = createSignal<string>("");
  const value = () => (props.value === undefined ? localValue() : props.value);

  function setValue(next: string) {
    setLocalValue(next);
    props.onValueChange?.(next);
  }

  const [localNumberValue, setLocalNumberValue] = createSignal<number>();
  const numberValue = () =>
    props.numberValue === undefined ? localNumberValue() : props.numberValue;

  function setNumberValue(next: number) {
    setLocalNumberValue(next);
    props.onNumberValueChange?.(next);
  }

  const textType = createMemo((): "text" | "email" | "password" | "search" | "tel" | "url" => {
    const current = props.type;
    return current === "number" ? "text" : current;
  });

  return (
    <>
      <Show
        when={props.type === "number"}
        fallback={
          <input
            type={textType()}
            class={cx(classes, sizeStyles[props.size], props.class)}
            data-slot="input"
            data-size={props.size}
            placeholder={props.placeholder}
            disabled={props.disabled}
            required={props.required}
            name={props.name}
            value={value()}
            onInput={(event) => {
              setValue(event.currentTarget.value);
              props.onInput?.(event);
            }}
            {...others}
          />
        }
      >
        <input
          type="number"
          class={cx(classes, sizeStyles[props.size], props.class)}
            data-slot="input"
            data-size={props.size}
          placeholder={props.placeholder}
          disabled={props.disabled}
          required={props.required}
          name={props.name}
          value={untrack(numberValue) ?? ""}
          ref={modelText(numberValue, setNumberValue, { number: true })}
          onInput={(event) => props.onInput?.(event)}
          {...others}
        />
      </Show>
    </>
  );
}
//# sourceMappingURL=Input.tsx.map
