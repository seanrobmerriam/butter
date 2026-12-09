import { cx } from "../_unframework/cx";
import { itemBase, subTriggerOpen } from "../lib/menu-styles";
import { DropdownMenuSubContentIdKey, DropdownMenuSubOpenKey } from "./DropdownMenuSub";
import {
  type ComponentProps,
  type JSX,
  createMemo,
  mergeProps,
  splitProps,
  useContext,
} from "solid-js";

export interface DropdownMenuSubTriggerProps {
  disabled?: boolean;
  /** Indents the item to line up with checkbox and radio items. */
  inset?: boolean;
}

export interface DropdownMenuSubTriggerSlots {
  children?: JSX.Element;
}

export default function DropdownMenuSubTrigger(
  rawProps: DropdownMenuSubTriggerProps &
    DropdownMenuSubTriggerSlots &
    Omit<ComponentProps<"button">, "disabled" | "inset" | "children" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const props = mergeProps(
    { disabled: false, inset: false } satisfies Partial<DropdownMenuSubTriggerProps>,
    rawProps,
  );
  const [, others] = splitProps(props, ["disabled", "inset", "children", "class"]);

  const closed = createMemo(() => false);
  const open = useContext(DropdownMenuSubOpenKey) ?? {
    get value() {
      return closed();
    },
  };
  const contentId = useContext(DropdownMenuSubContentIdKey);

  return (
    <button
      type="button"
      role="menuitem"
      disabled={props.disabled}
      tabindex="-1"
      aria-haspopup="menu"
      aria-expanded={open.value ? "true" : "false"}
      aria-controls={contentId}
      data-menu-item="true"
      data-menu-sub-trigger="true"
      data-state={open.value ? "open" : "closed"}
      data-disabled={props.disabled ? "" : undefined}
      class={cx(itemBase, subTriggerOpen, props.inset ? "pl-8" : null, props.class)}
      {...others}
    >
      {props.children}
      <svg
        class="ml-auto size-4"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </button>
  );
}
//# sourceMappingURL=DropdownMenuSubTrigger.tsx.map
