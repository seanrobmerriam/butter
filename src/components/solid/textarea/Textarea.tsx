import { cx } from "../_unframework/cx";
import { type ComponentProps, type JSX, createSignal, mergeProps, splitProps } from "solid-js";
import { isServer } from "solid-js/web";

export interface TextareaProps {
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  invalid?: boolean;
  name?: string;
  rows?: number;
}

export interface TextareaModels {
  value?: string;
  onValueChange?: (value: string) => void;
}

export default function Textarea(
  rawProps: TextareaProps &
    TextareaModels &
    Omit<
      ComponentProps<"textarea">,
      | "placeholder"
      | "disabled"
      | "required"
      | "invalid"
      | "name"
      | "rows"
      | "value"
      | "style"
      | "onInput"
    > & {
      style?: JSX.CSSProperties;
      onInput?: Extract<ComponentProps<"textarea">["onInput"], (event: never) => void>;
    },
) {
  const props = mergeProps(
    { disabled: false, required: false, invalid: false, rows: 4 } satisfies Partial<TextareaProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "placeholder",
    "disabled",
    "required",
    "invalid",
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
      class={cx(
        "flex min-h-[80px] w-full rounded-lg border bg-background px-3 py-2 text-sm",
        "ring-offset-background placeholder:text-muted-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        props.invalid
          ? "border-destructive focus-visible:ring-destructive"
          : "border-input focus-visible:ring-ring",
        "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive",
        props.class,
      )}
      placeholder={props.placeholder}
      disabled={props.disabled}
      required={props.required}
      aria-invalid={props.invalid ? "true" : undefined}
      name={props.name}
      rows={props.rows}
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
//# sourceMappingURL=Textarea.tsx.map
