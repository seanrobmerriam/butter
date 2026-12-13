import { indicatorItemBase } from "../lib/menu-styles";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type QRL,
  Slot,
  component$,
  useComputed$,
  useSignal,
} from "@qwik.dev/core";

export interface DropdownMenuCheckboxItemProps {
  disabled?: boolean;
}

export interface DropdownMenuCheckboxItemModels {
  checked?: boolean;
  onCheckedChange$?: QRL<(checked: boolean) => void>;
}

export default component$<
  DropdownMenuCheckboxItemProps &
    DropdownMenuCheckboxItemModels &
    Omit<PropsOf<"button">, "disabled" | "checked" | "onCheckedChange$" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(
  ({
    disabled = false,
    checked: checkedProp,
    onCheckedChange$,
    class: className,
    style,
    onClick$,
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

    return (
      <button
        type="button"
        role="menuitemcheckbox"
        aria-checked={checked.value ? "true" : "false"}
        disabled={disabled}
        tabIndex={-1}
        data-menu-item="true"
        data-menu-checkbox-item="true"
        data-checked={checked.value ? "true" : "false"}
        data-disabled={disabled ? "" : undefined}
        class={[indicatorItemBase, className]}
        onClick$={[$(() => setChecked(!checked.value)), onClick$]}
        style={style}
        {...attributes}
      >
        <span class="absolute left-2 flex size-3.5 items-center justify-center">
          {checked.value ? (
            <svg
              class="size-4"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : null}
        </span>
        <Slot />
      </button>
    );
  },
);
//# sourceMappingURL=DropdownMenuCheckboxItem.tsx.map
