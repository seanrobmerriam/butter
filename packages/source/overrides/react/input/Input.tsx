import { cx } from "../_unframework/cx";
import { useModelText } from "../_unframework/useModelText";
import { type ComponentPropsWithRef, useMemo, useState } from "react";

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
  onNumberValueChange?: (value: number | undefined) => void;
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

export type InputAttributes = Omit<
  ComponentPropsWithRef<"input">,
  | "type"
  | "placeholder"
  | "disabled"
  | "required"
  | "name"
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
          className={cx(classes, className)}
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
          className={cx(classes, className)}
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
