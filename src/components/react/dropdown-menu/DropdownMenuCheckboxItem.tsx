import { cx } from "../_unframework/cx";
import { indicatorItemBase } from "../lib/menu-styles";
import {
  type ComponentPropsWithRef,
  type ReactNode,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

export interface DropdownMenuCheckboxItemProps {
  disabled?: boolean;
}

export interface DropdownMenuCheckboxItemModels {
  checked?: boolean;
  onCheckedChange?: (value: boolean) => void;
}

export interface DropdownMenuCheckboxItemSlots {
  children?: ReactNode;
}

export type DropdownMenuCheckboxItemAttributes = Omit<
  ComponentPropsWithRef<"button">,
  "disabled" | "checked" | "onCheckedChange" | "children"
>;

export default function DropdownMenuCheckboxItem({
  disabled = false,
  checked: checkedProp,
  onCheckedChange,
  children,
  className,
  style,
  onClick,
  ...attributes
}: DropdownMenuCheckboxItemProps &
  DropdownMenuCheckboxItemModels &
  DropdownMenuCheckboxItemSlots &
  DropdownMenuCheckboxItemAttributes) {
  const [localChecked, setLocalChecked] = useState<{ value: boolean }>({ value: false });
  const checked = checkedProp === undefined ? localChecked.value : checkedProp;
  const checkedRef = useRef(checked);

  useLayoutEffect(() => {
    checkedRef.current = checked;
  });

  return (
    <button
      type="button"
      role="menuitemcheckbox"
      aria-checked={checked ? "true" : "false"}
      disabled={disabled}
      tabIndex={-1}
      data-menu-item="true"
      data-menu-checkbox-item="true"
      data-checked={checked ? "true" : "false"}
      data-disabled={disabled ? "" : undefined}
      className={cx(indicatorItemBase, className)}
      onClick={(event) => {
        checkedRef.current = !checkedRef.current;
        setLocalChecked({ value: checkedRef.current });
        onCheckedChange?.(checkedRef.current);
        onClick?.(event);
      }}
      style={style}
      {...attributes}
    >
      <span className="absolute left-2 flex size-3.5 items-center justify-center">
        {checked ? (
          <svg
            className="size-4"
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        ) : null}
      </span>
      {children}
    </button>
  );
}
//# sourceMappingURL=DropdownMenuCheckboxItem.tsx.map
