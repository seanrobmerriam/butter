import { modelText } from "../_unframework/modelText";
import { scopeAttributes } from "../_unframework/scopeAttributes";
import { Show, createMemo, createSignal, mergeProps, untrack } from "solid-js";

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
  onValueChange?: (value: string) => void;
  numberValue?: number;
  onNumberValueChange?: (value: number) => void;
}

export default function InputGroupInput(rawProps: InputGroupInputProps & InputGroupInputModels) {
  const props = mergeProps(
    { type: "text", disabled: false, required: false } satisfies Partial<InputGroupInputProps>,
    rawProps,
  );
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
            class="flex-1 min-w-0 h-9 px-3 py-2 text-sm bg-transparent placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            placeholder={props.placeholder}
            disabled={props.disabled}
            required={props.required}
            name={props.name}
            data-slot="input-group-control"
            value={value()}
            onInput={(event) => setValue(event.currentTarget.value)}
            {...scopeAttributes(props)}
          />
        }
      >
        <input
          type="number"
          class="flex-1 min-w-0 h-9 px-3 py-2 text-sm bg-transparent placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
          placeholder={props.placeholder}
          disabled={props.disabled}
          required={props.required}
          name={props.name}
          data-slot="input-group-control"
          value={untrack(numberValue) ?? ""}
          ref={modelText(numberValue, setNumberValue, { number: true })}
          {...scopeAttributes(props)}
        />
      </Show>
    </>
  );
}
//# sourceMappingURL=InputGroupInput.tsx.map
