import { type ComponentProps, type JSX, createSignal, mergeProps, splitProps } from "solid-js";
import { isServer } from "solid-js/web";

export interface InputGroupTextareaProps {
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  rows?: number;
}

export interface InputGroupTextareaModels {
  value?: string;
  onValueChange?: (value: string) => void;
}

export default function InputGroupTextarea(
  rawProps: InputGroupTextareaProps &
    InputGroupTextareaModels &
    Omit<
      ComponentProps<"textarea">,
      "placeholder" | "disabled" | "required" | "name" | "rows" | "value" | "style" | "onInput"
    > & {
      style?: JSX.CSSProperties;
      onInput?: Extract<ComponentProps<"textarea">["onInput"], (event: never) => void>;
    },
) {
  const props = mergeProps(
    { disabled: false, required: false, rows: 4 } satisfies Partial<InputGroupTextareaProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "placeholder",
    "disabled",
    "required",
    "name",
    "rows",
    "value",
    "onValueChange",
    "class",
    "onInput",
  ]);

  const [localValue, setLocalValue] = createSignal<string>("");
  const value = () => (props.value === undefined ? localValue() : props.value);

  function setValue(next: string) {
    setLocalValue(next);
    props.onValueChange?.(next);
  }

  return (
    <textarea
      class={
        props.class
          ? `flex-1 min-w-0 w-full px-3 py-2 text-sm bg-transparent resize-none placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${props.class}`
          : "flex-1 min-w-0 w-full px-3 py-2 text-sm bg-transparent resize-none placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
      }
      placeholder={props.placeholder}
      disabled={props.disabled}
      required={props.required}
      name={props.name}
      rows={props.rows}
      data-slot="input-group-control"
      value={isServer ? undefined : value()}
      children={isServer ? value() : undefined}
      onInput={(event) => {
        setValue(event.currentTarget.value);
        props.onInput?.(event);
      }}
      ref={textCaret}
      {...others}
    />
  );
}

/** Puts a field's caret after its text, as setting the text of an empty field leaves it. */
function textCaret(field: HTMLTextAreaElement) {
  const text = field.value;
  field.value = "";
  field.value = text;
}
//# sourceMappingURL=InputGroupTextarea.tsx.map
