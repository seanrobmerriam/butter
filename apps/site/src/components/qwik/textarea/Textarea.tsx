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
  onValueChange$?: QRL<(value: string) => void>;
}

export default component$<
  TextareaProps &
    TextareaModels &
    Omit<
      PropsOf<"textarea">,
      | "placeholder"
      | "disabled"
      | "required"
      | "invalid"
      | "name"
      | "rows"
      | "value"
      | "onValueChange$"
      | "class"
      | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    placeholder,
    disabled = false,
    required = false,
    invalid = false,
    name,
    rows = 4,
    value: valueProp,
    onValueChange$,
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

    const currentValue = value.value;

    return (
      <textarea
        class={[
          "flex min-h-[80px] w-full rounded-lg border bg-background px-3 py-2 text-sm",
          "ring-offset-background placeholder:text-muted-foreground",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-50",
          invalid
            ? "border-destructive focus-visible:ring-destructive"
            : "border-input focus-visible:ring-ring",
          "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive",
          className,
        ]}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        aria-invalid={invalid ? "true" : undefined}
        name={name}
        rows={rows}
        value={currentValue}
        onInput$={[$((_, element) => setValue(element.value)), onInput$]}
        style={style}
        {...attributes}
      />
    );
  },
);
//# sourceMappingURL=Textarea.tsx.map
