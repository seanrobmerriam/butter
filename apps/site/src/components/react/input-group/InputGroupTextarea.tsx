import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import { type ComponentPropsWithRef, useMemo, useState } from "react";

export interface InputGroupTextareaProps {
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  name?: string;
  rows?: number;
}

export interface InputGroupTextareaModels {
  value?: string;
  onValueChange?: (value: string) => void;
}

export type InputGroupTextareaAttributes = Omit<
  ComponentPropsWithRef<"textarea">,
  "placeholder" | "disabled" | "required" | "name" | "rows" | "value" | "onValueChange" | "children"
>;

export default function InputGroupTextarea({
  placeholder,
  disabled = false,
  required = false,
  name,
  rows = 4,
  value: valueProp,
  onValueChange,
  className,
  style,
  onChange,
  ref,
  ...attributes
}: InputGroupTextareaProps & InputGroupTextareaModels & InputGroupTextareaAttributes) {
  const [localValue, setLocalValue] = useState<{ value: string }>({ value: "" });
  const value = valueProp === undefined ? localValue.value : valueProp;

  const [textareaCaret] = useState(() => (element: HTMLTextAreaElement | null) => {
    if (element) {
      const text = element.value;
      element.value = "";
      element.value = text;
    }
  });

  const rootRef = useMemo(() => mergeRefs(textareaCaret, ref), [textareaCaret, ref]);

  return (
    <textarea
      className={cx(
        "flex-1 min-w-0 w-full px-3 py-2 text-sm bg-transparent resize-none placeholder:text-muted-foreground focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      placeholder={placeholder}
      disabled={disabled}
      required={required}
      name={name}
      rows={rows}
      data-slot="input-group-control"
      value={value}
      onChange={(event) => {
        setLocalValue({ value: event.target.value });
        onValueChange?.(event.target.value);
        onChange?.(event);
      }}
      ref={rootRef}
      style={style}
      {...attributes}
    />
  );
}
//# sourceMappingURL=InputGroupTextarea.tsx.map
