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

export interface InputProps {
  type?: InputType;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
}

export interface InputModels {
  value?: string;
  onValueChange?: (value: string) => void;
  numberValue?: number;
  onNumberValueChange?: (value: number) => void;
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
    { type: "text", disabled: false, required: false } satisfies Partial<InputProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "type",
    "placeholder",
    "disabled",
    "required",
    "name",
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
            class={cx(classes, props.class)}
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
          class={cx(classes, props.class)}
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
