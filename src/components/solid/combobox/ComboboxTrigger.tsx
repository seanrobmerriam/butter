import { cx } from "../_unframework/cx";
import HugeIcon from "../icon/HugeIcon";
import { ArrowDown01Icon, Cancel01Icon } from "../icon/icons";
import { type ComponentProps, type JSX, Show, mergeProps, splitProps } from "solid-js";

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
  rightIcon?: JSX.Element;
}

export default function ComboboxTrigger(
  rawProps: ComboboxTriggerProps &
    ComboboxTriggerEvents &
    ComboboxTriggerSlots &
    Omit<
      ComponentProps<"div">,
      "label" | "disabled" | "clearable" | "inputGroupControl" | "rightIcon" | "style"
    > & { style?: JSX.CSSProperties },
) {
  const props = mergeProps(
    {
      label: "Select an option",
      disabled: false,
      clearable: false,
      inputGroupControl: false,
    } satisfies Partial<ComboboxTriggerProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "label",
    "disabled",
    "clearable",
    "inputGroupControl",
    "onClear",
    "rightIcon",
    "class",
  ]);

  return (
    <div class={props.class ? `relative w-full ${props.class}` : "relative w-full"} {...others}>
      <button
        type="button"
        class={cx(
          "flex h-10 w-full items-center justify-between rounded-md border bg-background px-3 py-2 text-sm",
          "border-input focus:ring-ring",
          "ring-offset-background placeholder:text-muted-foreground",
          "focus:outline-none focus:ring-2 focus:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-50",
          props.inputGroupControl
            ? "rounded-none border-0 bg-transparent px-3 focus:ring-0 focus:ring-offset-0"
            : null,
        )}
        data-popover-trigger="true"
        data-combobox-trigger="true"
        data-slot={props.inputGroupControl ? "input-group-control" : undefined}
        aria-haspopup="listbox"
        disabled={props.disabled}
      >
        <span class="truncate text-left" data-combobox-value="true">
          {props.label}
        </span>
        {props.rightIcon ?? (
          <HugeIcon icon={ArrowDown01Icon} size="sm" class="text-muted-foreground" />
        )}
      </button>
      <Show when={props.clearable && !props.disabled}>
        <span class="absolute right-8 top-1/2 flex -translate-y-1/2 items-center">
          <button
            type="button"
            class="inline-flex items-center justify-center rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground"
            data-combobox-clear="true"
            aria-label="Clear selection"
            onClick={() => props.onClear?.()}
          >
            <HugeIcon icon={Cancel01Icon} size="sm" />
          </button>
        </span>
      </Show>
    </div>
  );
}
//# sourceMappingURL=ComboboxTrigger.tsx.map
