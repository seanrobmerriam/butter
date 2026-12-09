import { indicatorItemBase } from "../lib/menu-styles";
import { MenubarRadioValueKey } from "./MenubarRadioGroup";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export interface MenubarRadioItemProps {
  value: string;
  disabled?: boolean;
}

export default component$<
  MenubarRadioItemProps &
    Omit<PropsOf<"button">, "value" | "disabled" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ value, disabled = false, class: className, style, ...attributes }) => {
  const none = useComputed$(() => "");
  const selected = useContext(MenubarRadioValueKey, (provided?) =>
    provided === undefined ? none : provided,
  );
  const checked = useComputed$(() => selected.value === value);

  return (
    <button
      type="button"
      role="menuitemradio"
      aria-checked={checked.value ? "true" : "false"}
      disabled={disabled}
      tabIndex={-1}
      data-menu-item="true"
      data-menu-radio-item="true"
      data-value={value}
      data-checked={checked.value ? "true" : "false"}
      data-disabled={disabled ? "" : undefined}
      class={[indicatorItemBase, className]}
      style={style}
      {...attributes}
    >
      <span class="absolute left-2 flex size-3.5 items-center justify-center">
        {checked.value ? (
          <svg class="size-2 fill-current" aria-hidden="true" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
          </svg>
        ) : null}
      </span>
      <Slot />
    </button>
  );
});
//# sourceMappingURL=MenubarRadioItem.tsx.map
