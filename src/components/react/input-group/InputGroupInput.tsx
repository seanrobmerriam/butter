import { scopeAttributes } from "../_unframework/scopeAttributes";
import { useModelText } from "../_unframework/useModelText";
import { useMemo, useState } from "react";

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
  ...attributes
}: InputGroupInputProps & InputGroupInputModels) {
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
          className="flex-1 min-w-0 h-9 px-3 py-2 text-sm bg-transparent placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          name={name}
          data-slot="input-group-control"
          {...numberValueField}
          {...scopeAttributes(attributes)}
        />
      ) : (
        <input
          key={1}
          type={textType}
          className="flex-1 min-w-0 h-9 px-3 py-2 text-sm bg-transparent placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          name={name}
          data-slot="input-group-control"
          value={value}
          onChange={(event) => {
            setLocalValue({ value: event.target.value });
            onValueChange?.(event.target.value);
          }}
          {...scopeAttributes(attributes)}
        />
      )}
    </>
  );
}
//# sourceMappingURL=InputGroupInput.tsx.map
