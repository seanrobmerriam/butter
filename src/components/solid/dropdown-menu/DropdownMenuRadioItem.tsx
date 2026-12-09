import { cx } from "../_unframework/cx";
import { indicatorItemBase } from "../lib/menu-styles";
import { DropdownMenuRadioValueKey } from "./DropdownMenuRadioGroup";
import {
  type ComponentProps,
  type JSX,
  Show,
  createMemo,
  mergeProps,
  splitProps,
  useContext,
} from "solid-js";

export interface DropdownMenuRadioItemProps {
  value: string;
  disabled?: boolean;
}

export interface DropdownMenuRadioItemSlots {
  children?: JSX.Element;
}

export default function DropdownMenuRadioItem(
  rawProps: DropdownMenuRadioItemProps &
    DropdownMenuRadioItemSlots &
    Omit<ComponentProps<"button">, "value" | "disabled" | "children" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const props = mergeProps(
    { disabled: false } satisfies Partial<DropdownMenuRadioItemProps>,
    rawProps,
  );
  const [, others] = splitProps(props, ["value", "disabled", "children", "class"]);

  const none = createMemo(() => "");
  const selected = useContext(DropdownMenuRadioValueKey) ?? {
    get value() {
      return none();
    },
  };
  const checked = createMemo(() => selected.value === props.value);

  return (
    <button
      type="button"
      role="menuitemradio"
      aria-checked={checked() ? "true" : "false"}
      disabled={props.disabled}
      tabindex="-1"
      data-menu-item="true"
      data-menu-radio-item="true"
      data-value={props.value}
      data-checked={checked() ? "true" : "false"}
      data-disabled={props.disabled ? "" : undefined}
      class={cx(indicatorItemBase, props.class)}
      {...others}
    >
      <span class="absolute left-2 flex size-3.5 items-center justify-center">
        <Show when={checked()}>
          <svg class="size-2 fill-current" aria-hidden="true" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
          </svg>
        </Show>
      </span>
      {props.children}
    </button>
  );
}
//# sourceMappingURL=DropdownMenuRadioItem.tsx.map
