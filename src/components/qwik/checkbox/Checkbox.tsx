import { scopeAttributes } from "../_unframework/scopeAttributes";
import HugeIcon from "../icon/HugeIcon";
import { Tick02Icon } from "../icon/icons";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type QRL,
  type Signal,
  component$,
  useComputed$,
  useSignal,
} from "@qwik.dev/core";

export interface CheckboxProps {
  disabled?: boolean;
  required?: boolean;
  name?: string;
  /** Submitted with the form when checked (default "on", as the browser does). */
  value?: string;
}

export interface CheckboxModels {
  checked?: boolean;
  onCheckedChange$?: QRL<(checked: boolean) => void>;
}

const inputClasses = [
  "peer size-4 shrink-0 appearance-none rounded-sm border border-border bg-background",
  "cursor-pointer transition-colors",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "disabled:cursor-not-allowed disabled:opacity-50",
  "checked:bg-primary checked:border-primary",
  "aria-invalid:border-destructive",
].join(" ");

export default component$<
  CheckboxProps &
    CheckboxModels &
    Omit<
      PropsOf<"input">,
      | "disabled"
      | "required"
      | "name"
      | "value"
      | "checked"
      | "onCheckedChange$"
      | "class"
      | "style"
      | "ref"
    > & { class?: ClassList; style?: CSSProperties; ref?: Signal<Element | undefined> }
>(
  ({
    disabled = false,
    required = false,
    name,
    value = "on",
    checked: checkedProp,
    onCheckedChange$,
    class: className,
    style,
    onChange$,
    ref,
    ...attributes
  }) => {
    const checkedLocal = useSignal<boolean>(false);
    const checked = useComputed$(() =>
      checkedProp === undefined ? checkedLocal.value : checkedProp,
    );

    const setChecked = $(async (next: boolean) => {
      if (checkedProp === undefined) checkedLocal.value = next;
      await onCheckedChange$?.(next);
    });

    const currentChecked = checked.value;

    return (
      <span
        class="relative inline-flex items-center justify-center"
        {...scopeAttributes(attributes)}
        ref={ref}
      >
        <input
          type="checkbox"
          name={name}
          value={value}
          disabled={disabled}
          required={required}
          class={[inputClasses, className]}
          checked={currentChecked}
          onChange$={[$((_, element) => setChecked(element.checked)), onChange$]}
          style={style}
          {...restAttributes(attributes)}
        />
        <HugeIcon
          icon={Tick02Icon}
          class={[
            "pointer-events-none absolute size-3 text-primary-foreground opacity-0 peer-checked:opacity-100 transition-opacity",
          ]}
        />
      </span>
    );
  },
);

/** What the consumer passes, but the scope attributes its root keeps. */
function restAttributes(attributes: PropsOf<"input">): PropsOf<"input"> {
  return Object.fromEntries(
    Object.entries(attributes).filter(([key]) => !key.startsWith("data-uf-")),
  );
}
//# sourceMappingURL=Checkbox.tsx.map
