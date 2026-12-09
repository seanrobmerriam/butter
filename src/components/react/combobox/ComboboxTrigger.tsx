import { cx } from "../_unframework/cx";
import HugeIcon from "../icon/HugeIcon";
import { ArrowDown01Icon, Cancel01Icon } from "../icon/icons";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface ComboboxTriggerProps {
  /** The chosen option's label, or the placeholder. */
  label?: string;
  disabled?: boolean;
  /** Shows a clear button, which emits `clear`. */
  clearable?: boolean;
  /** Styles it as a control inside an InputGroup. */
  inputGroupControl?: boolean;
}

export interface ComboboxTriggerEvents {
  onClear?: () => void;
}

export interface ComboboxTriggerSlots {
  rightIcon?: ReactNode;
}

export type ComboboxTriggerAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "label" | "disabled" | "clearable" | "inputGroupControl" | "onClear" | "rightIcon" | "children"
>;

export default function ComboboxTrigger({
  label = "Select an option",
  disabled = false,
  clearable = false,
  inputGroupControl = false,
  onClear,
  rightIcon,
  className,
  style,
  ...attributes
}: ComboboxTriggerProps &
  ComboboxTriggerEvents &
  ComboboxTriggerSlots &
  ComboboxTriggerAttributes) {
  return (
    <div className={cx("relative w-full", className)} style={style} {...attributes}>
      <button
        type="button"
        className={cx(
          "flex h-10 w-full items-center justify-between rounded-md border bg-background px-3 py-2 text-sm",
          "border-input focus:ring-ring",
          "ring-offset-background placeholder:text-muted-foreground",
          "focus:outline-none focus:ring-2 focus:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-50",
          inputGroupControl
            ? "rounded-none border-0 bg-transparent px-3 focus:ring-0 focus:ring-offset-0"
            : null,
        )}
        data-popover-trigger="true"
        data-combobox-trigger="true"
        data-slot={inputGroupControl ? "input-group-control" : undefined}
        aria-haspopup="listbox"
        disabled={disabled}
      >
        <span className="truncate text-left" data-combobox-value="true">
          {label}
        </span>
        {rightIcon ?? (
          <HugeIcon icon={ArrowDown01Icon} size="sm" className="text-muted-foreground" />
        )}
      </button>
      {clearable && !disabled ? (
        <span className="absolute right-8 top-1/2 flex -translate-y-1/2 items-center">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground"
            data-combobox-clear="true"
            aria-label="Clear selection"
            onClick={() => onClear?.()}
          >
            <HugeIcon icon={Cancel01Icon} size="sm" />
          </button>
        </span>
      ) : null}
    </div>
  );
}
//# sourceMappingURL=ComboboxTrigger.tsx.map
