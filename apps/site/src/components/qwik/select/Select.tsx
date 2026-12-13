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

export interface SelectOptionData {
  value: string;
  label: string;
}

export interface SelectGroupData {
  label: string;
  options: SelectOptionData[];
}

export interface SelectProps {
  /** Options outside any group. They come before the groups. */
  options?: SelectOptionData[];
  /** Options in an <optgroup> each. */
  groups?: SelectGroupData[];
  name?: string;
  disabled?: boolean;
  required?: boolean;
  /** Shown, disabled, while no option is chosen. */
  placeholder?: string;
}

export interface SelectModels {
  value?: string;
  onValueChange$?: QRL<(value: string) => void>;
}

const classes = [
  "flex h-10 w-full items-center justify-between rounded-lg border border-input bg-background px-3 py-2 text-sm",
  "ring-offset-background",
  "placeholder:text-muted-foreground",
  "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  "aria-invalid:border-destructive aria-invalid:focus:ring-destructive",
  "disabled:cursor-not-allowed disabled:opacity-50",
  "[&>span]:line-clamp-1",
].join(" ");

export default component$<
  SelectProps &
    SelectModels &
    Omit<
      PropsOf<"select">,
      | "options"
      | "groups"
      | "name"
      | "disabled"
      | "required"
      | "placeholder"
      | "value"
      | "onValueChange$"
      | "class"
      | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    options = [],
    groups = [],
    name,
    disabled = false,
    required = false,
    placeholder,
    value: valueProp,
    onValueChange$,
    class: className,
    style,
    onChange$,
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
      <select
        name={name}
        disabled={disabled}
        required={required}
        class={[classes, className]}
        onChange$={[$((_, element) => setValue(element.value)), onChange$]}
        style={style}
        {...attributes}
      >
        <>
          {placeholder ? (
            <option selected={currentValue === ""} value="" disabled>
              {placeholder}
            </option>
          ) : null}
        </>
        {options.map((option) => (
          <option
            key={option.value}
            selected={currentValue === option.value}
            value={option.value}
          >{`${option.label ?? ""}`}</option>
        ))}
        {groups.map((group) => (
          <optgroup key={group.label} label={group.label}>
            {group.options.map((option) => (
              <option
                key={option.value}
                selected={currentValue === option.value}
                value={option.value}
              >{`${option.label ?? ""}`}</option>
            ))}
          </optgroup>
        ))}
      </select>
    );
  },
);
//# sourceMappingURL=Select.tsx.map
