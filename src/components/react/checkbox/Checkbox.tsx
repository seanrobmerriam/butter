import { cx } from "../_unframework/cx";
import { scopeAttributes } from "../_unframework/scopeAttributes";
import HugeIcon from "../icon/HugeIcon";
import { Tick02Icon } from "../icon/icons";
import { type ComponentPropsWithoutRef, type Ref, useState } from "react";

export interface CheckboxProps {
  disabled?: boolean;
  required?: boolean;
  name?: string;
  /** Submitted with the form when checked (default "on", as the browser does). */
  value?: string;
}

export interface CheckboxModels {
  checked?: boolean;
  onCheckedChange?: (value: boolean) => void;
}

export type CheckboxAttributes = Omit<
  ComponentPropsWithoutRef<"input">,
  "disabled" | "required" | "name" | "value" | "checked" | "onCheckedChange" | "children"
> & { ref?: Ref<HTMLSpanElement> };

const inputClasses = [
  "peer size-4 shrink-0 appearance-none rounded-sm border border-border bg-background",
  "cursor-pointer transition-colors",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "disabled:cursor-not-allowed disabled:opacity-50",
  "checked:bg-primary checked:border-primary",
  "aria-invalid:border-destructive",
].join(" ");

export default function Checkbox({
  disabled = false,
  required = false,
  name,
  value = "on",
  checked: checkedProp,
  onCheckedChange,
  className,
  style,
  onChange,
  ref,
  ...attributes
}: CheckboxProps & CheckboxModels & CheckboxAttributes) {
  const [localChecked, setLocalChecked] = useState<{ value: boolean }>({ value: false });
  const checked = checkedProp === undefined ? localChecked.value : checkedProp;

  return (
    <span
      className="relative inline-flex items-center justify-center"
      {...scopeAttributes(attributes)}
      ref={ref}
    >
      <input
        type="checkbox"
        name={name}
        value={value}
        disabled={disabled}
        required={required}
        className={cx(inputClasses, className)}
        checked={checked}
        onChange={(event) => {
          setLocalChecked({ value: event.target.checked });
          onCheckedChange?.(event.target.checked);
          onChange?.(event);
        }}
        style={style}
        {...restAttributes(attributes)}
      />
      <HugeIcon
        icon={Tick02Icon}
        className="pointer-events-none absolute size-3 text-primary-foreground opacity-0 peer-checked:opacity-100 transition-opacity"
      />
    </span>
  );
}

/** What the consumer passes, but the scope attributes of its styled parents, which the root keeps. */
function restAttributes<T extends object>(props: T): T {
  const rest = { ...props };
  for (const key of Object.keys(rest)) {
    if (key.startsWith("data-uf-")) Reflect.deleteProperty(rest, key);
  }
  return rest;
}
//# sourceMappingURL=Checkbox.tsx.map
