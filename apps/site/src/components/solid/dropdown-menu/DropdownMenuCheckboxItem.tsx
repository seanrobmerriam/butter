import { cx } from "../_unframework/cx";
import { indicatorItemBase } from "../lib/menu-styles";
import {
  type ComponentProps,
  type JSX,
  Show,
  createSignal,
  mergeProps,
  splitProps,
} from "solid-js";

export interface DropdownMenuCheckboxItemProps {
  disabled?: boolean;
}

export interface DropdownMenuCheckboxItemModels {
  checked?: boolean;
  onCheckedChange?: (value: boolean) => void;
}

export interface DropdownMenuCheckboxItemSlots {
  children?: JSX.Element;
}

export default function DropdownMenuCheckboxItem(
  rawProps: DropdownMenuCheckboxItemProps &
    DropdownMenuCheckboxItemModels &
    DropdownMenuCheckboxItemSlots &
    Omit<ComponentProps<"button">, "disabled" | "children" | "checked" | "style" | "onClick"> & {
      style?: JSX.CSSProperties;
      onClick?: Extract<ComponentProps<"button">["onClick"], (event: never) => void>;
    },
) {
  const props = mergeProps(
    { disabled: false } satisfies Partial<DropdownMenuCheckboxItemProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "disabled",
    "children",
    "checked",
    "onCheckedChange",
    "class",
    "onClick",
  ]);

  const [localChecked, setLocalChecked] = createSignal<boolean>(false);
  const checked = () => (props.checked === undefined ? localChecked() : props.checked);

  function setChecked(next: boolean) {
    setLocalChecked(next);
    props.onCheckedChange?.(next);
  }

  return (
    <button
      type="button"
      role="menuitemcheckbox"
      aria-checked={checked() ? "true" : "false"}
      disabled={props.disabled}
      tabindex="-1"
      data-menu-item="true"
      data-menu-checkbox-item="true"
      data-checked={checked() ? "true" : "false"}
      data-disabled={props.disabled ? "" : undefined}
      class={cx(indicatorItemBase, props.class)}
      onClick={(event) => {
        setChecked(!checked());
        props.onClick?.(event);
      }}
      {...others}
    >
      <span class="absolute left-2 flex size-3.5 items-center justify-center">
        <Show when={checked()}>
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
        </Show>
      </span>
      {props.children}
    </button>
  );
}
//# sourceMappingURL=DropdownMenuCheckboxItem.tsx.map
