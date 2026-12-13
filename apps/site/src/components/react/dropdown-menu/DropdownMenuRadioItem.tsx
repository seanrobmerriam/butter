import { cx } from "../_unframework/cx";
import { indicatorItemBase } from "../lib/menu-styles";
import { DropdownMenuRadioValueKey } from "./DropdownMenuRadioGroup";
import { type ComponentPropsWithRef, type ReactNode, use, useMemo } from "react";

export interface DropdownMenuRadioItemProps {
  value: string;
  disabled?: boolean;
}

export interface DropdownMenuRadioItemSlots {
  children?: ReactNode;
}

export type DropdownMenuRadioItemAttributes = Omit<
  ComponentPropsWithRef<"button">,
  "value" | "disabled" | "children"
>;

export default function DropdownMenuRadioItem({
  value,
  disabled = false,
  children,
  className,
  style,
  ...attributes
}: DropdownMenuRadioItemProps & DropdownMenuRadioItemSlots & DropdownMenuRadioItemAttributes) {
  const none = useMemo(() => "", []);
  const selected = use(DropdownMenuRadioValueKey) ?? refObject(none);
  const checked = useMemo(() => selected.value === value, [selected, value]);

  return (
    <button
      type="button"
      role="menuitemradio"
      aria-checked={checked ? "true" : "false"}
      disabled={disabled}
      tabIndex={-1}
      data-menu-item="true"
      data-menu-radio-item="true"
      data-value={value}
      data-checked={checked ? "true" : "false"}
      data-disabled={disabled ? "" : undefined}
      className={cx(indicatorItemBase, className)}
      style={style}
      {...attributes}
    >
      <span className="absolute left-2 flex size-3.5 items-center justify-center">
        {checked ? (
          <svg className="size-2 fill-current" aria-hidden="true" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
          </svg>
        ) : null}
      </span>
      {children}
    </button>
  );
}

/** A provided ref as its consumers read it: a `value` getter over the state. */
function refObject<T>(value: T): { readonly value: T } {
  return {
    get value() {
      return value;
    },
  };
}
//# sourceMappingURL=DropdownMenuRadioItem.tsx.map
