import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import { type ComponentPropsWithRef, useMemo, useState } from "react";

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
  onValueChange?: (value: string) => void;
}

export type TextareaAttributes = Omit<
  ComponentPropsWithRef<"textarea">,
  | "placeholder"
  | "disabled"
  | "required"
  | "invalid"
  | "name"
  | "rows"
  | "value"
  | "onValueChange"
  | "children"
>;

export default function Textarea({
  placeholder,
  disabled = false,
  required = false,
  invalid = false,
  name,
  rows = 4,
  value: valueProp,
  onValueChange,
  className,
  style,
  onChange,
  ref,
  ...attributes
}: TextareaProps & TextareaModels & TextareaAttributes) {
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
        "flex min-h-[80px] w-full rounded-lg border bg-background px-3 py-2 text-sm",
        "ring-offset-background placeholder:text-muted-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        invalid
          ? "border-destructive focus-visible:ring-destructive"
          : "border-input focus-visible:ring-ring",
        "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive",
        className,
      )}
      placeholder={placeholder}
      disabled={disabled}
      required={required}
      aria-invalid={invalid ? "true" : undefined}
      name={name}
      rows={rows}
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
//# sourceMappingURL=Textarea.tsx.map
