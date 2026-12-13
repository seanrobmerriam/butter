import { cx } from "../_unframework/cx";
import { type ComponentPropsWithRef, useLayoutEffect, useRef, useState } from "react";

export interface SwitchProps {
  /** Submits "on" or "off" under this name with a form. */
  name?: string;
  disabled?: boolean;
}

export interface SwitchModels {
  checked?: boolean;
  onCheckedChange?: (value: boolean) => void;
}

export type SwitchAttributes = Omit<
  ComponentPropsWithRef<"button">,
  "name" | "disabled" | "checked" | "onCheckedChange" | "children"
>;

export default function Switch({
  name,
  disabled = false,
  checked: checkedProp,
  onCheckedChange,
  className,
  style,
  onClick,
  ...attributes
}: SwitchProps & SwitchModels & SwitchAttributes) {
  const [localChecked, setLocalChecked] = useState<{ value: boolean }>({ value: false });
  const checked = checkedProp === undefined ? localChecked.value : checkedProp;
  const checkedRef = useRef(checked);

  useLayoutEffect(() => {
    checkedRef.current = checked;
  });

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked ? "true" : "false"}
      data-state={checked ? "checked" : "unchecked"}
      disabled={disabled}
      data-switch="true"
      className={cx(
        "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=unchecked]:bg-input",
        className,
      )}
      onClick={(event) => {
        checkedRef.current = !checkedRef.current;
        setLocalChecked({ value: checkedRef.current });
        onCheckedChange?.(checkedRef.current);
        onClick?.(event);
      }}
      style={style}
      {...attributes}
    >
      <span
        className="pointer-events-none block size-5 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
        data-state={checked ? "checked" : "unchecked"}
      />
      {name && checked ? (
        <input type="hidden" name={name} value="on" data-switch-input="true" />
      ) : null}
      {name && !checked ? (
        <input type="hidden" name={name} value="off" data-switch-input="true" />
      ) : null}
    </button>
  );
}
//# sourceMappingURL=Switch.tsx.map
