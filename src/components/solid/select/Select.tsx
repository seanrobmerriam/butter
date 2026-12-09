import { KeyedFor } from "../_unframework/KeyedFor";
import { cx } from "../_unframework/cx";
import { selectOptions } from "../_unframework/selectOptions";
import {
  type ComponentProps,
  type JSX,
  Show,
  createSignal,
  mergeProps,
  splitProps,
} from "solid-js";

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
  onValueChange?: (value: string) => void;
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

export default function Select(
  rawProps: SelectProps &
    SelectModels &
    Omit<
      ComponentProps<"select">,
      | "options"
      | "groups"
      | "name"
      | "disabled"
      | "required"
      | "placeholder"
      | "value"
      | "style"
      | "onChange"
    > & {
      style?: JSX.CSSProperties;
      onChange?: Extract<ComponentProps<"select">["onChange"], (event: never) => void>;
    },
) {
  const defaults: Required<Pick<SelectProps, "options" | "groups" | "disabled" | "required">> = {
    options: [],
    groups: [],
    disabled: false,
    required: false,
  };
  const props = mergeProps(defaults, rawProps);
  const [, others] = splitProps(props, [
    "options",
    "groups",
    "name",
    "disabled",
    "required",
    "placeholder",
    "value",
    "onValueChange",
    "class",
    "onChange",
  ]);

  const [localValue, setLocalValue] = createSignal<string>("");
  const value = () => (props.value === undefined ? localValue() : props.value);

  function setValue(next: string) {
    setLocalValue(next);
    props.onValueChange?.(next);
  }

  return (
    <select
      name={props.name}
      disabled={props.disabled}
      required={props.required}
      class={cx(classes, props.class)}
      onChange={(event) => {
        setValue(event.currentTarget.value);
        props.onChange?.(event);
      }}
      ref={(select) => selectOptions(select, value)}
      {...others}
    >
      <Show when={props.placeholder}>
        {(placeholder) => (
          <option value="" disabled selected={value() === ""}>
            {placeholder()}
          </option>
        )}
      </Show>
      <KeyedFor each={props.options} by={(option) => option.value}>
        {(option) => (
          <option value={option.value.value} selected={value() === option.value.value}>
            {option.value.label}
          </option>
        )}
      </KeyedFor>
      <KeyedFor each={props.groups} by={(group) => group.label}>
        {(group) => (
          <optgroup label={group.value.label}>
            <KeyedFor each={group.value.options} by={(option) => option.value}>
              {(option) => <option value={option.value.value}>{option.value.label}</option>}
            </KeyedFor>
          </optgroup>
        )}
      </KeyedFor>
    </select>
  );
}
//# sourceMappingURL=Select.tsx.map
