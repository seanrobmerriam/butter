import { cx } from "../_unframework/cx";
import { type ComponentPropsWithRef, useState } from "react";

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

export type SelectAttributes = Omit<
  ComponentPropsWithRef<"select">,
  | "options"
  | "groups"
  | "name"
  | "disabled"
  | "required"
  | "placeholder"
  | "value"
  | "onValueChange"
  | "children"
>;

const classes = [
  "flex h-10 w-full items-center justify-between rounded-lg border border-input bg-background px-3 py-2 text-sm",
  "ring-offset-background",
  "placeholder:text-muted-foreground",
  "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  "aria-invalid:border-destructive aria-invalid:focus:ring-destructive",
  "disabled:cursor-not-allowed disabled:opacity-50",
  "[&>span]:line-clamp-1",
].join(" ");

export default function Select({
  options = [],
  groups = [],
  name,
  disabled = false,
  required = false,
  placeholder,
  value: valueProp,
  onValueChange,
  className,
  style,
  onChange,
  ...attributes
}: SelectProps & SelectModels & SelectAttributes) {
  const [localValue, setLocalValue] = useState<{ value: string }>({ value: "" });
  const value = valueProp === undefined ? localValue.value : valueProp;

  return (
    <select
      name={name}
      disabled={disabled}
      required={required}
      className={cx(classes, className)}
      value={value}
      onChange={(event) => {
        setLocalValue({ value: event.target.value });
        onValueChange?.(event.target.value);
        onChange?.(event);
      }}
      style={style}
      {...attributes}
    >
      {placeholder ? (
        <option value="" disabled>
          {placeholder}
        </option>
      ) : null}
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
      {groups.map((group) => (
        <optgroup key={group.label} label={group.label}>
          {group.options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}
//# sourceMappingURL=Select.tsx.map
