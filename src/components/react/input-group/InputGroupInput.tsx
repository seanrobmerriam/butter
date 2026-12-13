import { cx } from "../_unframework/cx";
import { useModelText } from "../_unframework/useModelText";
import { type ComponentPropsWithRef, useMemo, useState } from "react";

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
  onNumberValueChange?: (value: number | undefined) => void;
}

export type InputGroupInputAttributes = Omit<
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

export default function InputGroupInput({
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
}: InputGroupInputProps & InputGroupInputModels & InputGroupInputAttributes) {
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
          className={cx(
            "flex-1 min-w-0 h-9 px-3 py-2 text-sm bg-transparent placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
            className,
          )}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          name={name}
          data-slot="input-group-control"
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
          className={cx(
            "flex-1 min-w-0 h-9 px-3 py-2 text-sm bg-transparent placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
            className,
          )}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          name={name}
          data-slot="input-group-control"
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
//# sourceMappingURL=InputGroupInput.tsx.map
