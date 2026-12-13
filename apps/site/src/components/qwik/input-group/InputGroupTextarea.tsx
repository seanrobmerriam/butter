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

export interface InputGroupTextareaProps {
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  rows?: number;
}

export interface InputGroupTextareaModels {
  value?: string;
  onValueChange$?: QRL<(value: string) => void>;
}

export default component$<
  InputGroupTextareaProps &
    InputGroupTextareaModels &
    Omit<
      PropsOf<"textarea">,
      | "placeholder"
      | "disabled"
      | "required"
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
          "flex-1 min-w-0 w-full px-3 py-2 text-sm bg-transparent resize-none placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          className,
        ]}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        name={name}
        rows={rows}
        data-slot="input-group-control"
        value={currentValue}
        onInput$={[$((_, element) => setValue(element.value)), onInput$]}
        style={style}
        {...attributes}
      />
    );
  },
);
//# sourceMappingURL=InputGroupTextarea.tsx.map
