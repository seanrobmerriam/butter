import { cx } from "../_unframework/cx";
import { useModelText } from "../_unframework/useModelText";
import { type ComponentPropsWithRef, useMemo, useState } from "react";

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
  onNumberValueChange?: (value: number | undefined) => void;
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

export type InputAttributes = Omit<
  ComponentPropsWithRef<"input">,
  | "type"
  | "placeholder"
  | "disabled"
  | "required"
  | "name"
  | "size"
  | "value"
  | "onValueChange"
  | "numberValue"
  | "onNumberValueChange"
  | "children"
>;

export default function Input({
  type = "text",
  placeholder,
  disabled = false,
  required = false,
  name,
  size = "default",
  value: valueProp,
  onValueChange,
  numberValue: numberValueProp,
  onNumberValueChange,
  className,
  style,
  onChange,
  onFocus,
  onBlur,
  ...attributes
}: InputProps & InputModels & InputAttributes) {
  const [localValue, setLocalValue] = useState<{ value: string }>({ value: "" });
  const value = valueProp === undefined ? localValue.value : valueProp;

  const [localNumberValue, setLocalNumberValue] = useState<{ value: number | undefined }>({
    value: undefined,
  });
  const numberValue = numberValueProp === undefined ? localNumberValue.value : numberValueProp;

  const textType = useMemo((): "text" | "email" | "password" | "search" | "tel" | "url" => {
    const current = type;
    return current === "number" ? "text" : current;
  }, [type]);
  const numberValueField = useModelText(
    numberValue,
    (value_1) => {
      setLocalNumberValue({ value: value_1 });
      onNumberValueChange?.(value_1);
    },
    { number: true },
  );

  return (
    <>
      {type === "number" ? (
        <input
          key={0}
          type="number"
          className={cx(classes, sizeStyles[size], className)}
          data-slot="input"
          data-size={size}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          name={name}
          {...numberValueField}
          onChange={(event) => {
            numberValueField.onChange(event);
            onChange?.(event);
          }}
          onFocus={(event) => {
            numberValueField.onFocus();
            onFocus?.(event);
          }}
          onBlur={(event) => {
            numberValueField.onBlur();
            onBlur?.(event);
          }}
          style={style}
          {...attributes}
        />
      ) : (
        <input
          key={1}
          type={textType}
          className={cx(classes, sizeStyles[size], className)}
          data-slot="input"
          data-size={size}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          name={name}
          value={value}
          onChange={(event) => {
            setLocalValue({ value: event.target.value });
            onValueChange?.(event.target.value);
            onChange?.(event);
          }}
          onFocus={onFocus}
          onBlur={onBlur}
          style={style}
          {...attributes}
        />
      )}
    </>
  );
}
//# sourceMappingURL=Input.tsx.map
