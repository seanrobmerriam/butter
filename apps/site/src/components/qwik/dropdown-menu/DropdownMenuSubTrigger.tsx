import { itemBase, subTriggerOpen } from "../lib/menu-styles";
import { DropdownMenuSubContentIdKey, DropdownMenuSubOpenKey } from "./DropdownMenuSub";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useComputed$,
  useContext,
} from "@qwik.dev/core";

export interface DropdownMenuSubTriggerProps {
  disabled?: boolean;
  /** Indents the item to line up with checkbox and radio items. */
  inset?: boolean;
}

export default component$<
  DropdownMenuSubTriggerProps &
    Omit<PropsOf<"button">, "disabled" | "inset" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ disabled = false, inset = false, class: className, style, ...attributes }) => {
  const closed = useComputed$(() => false);
  const open = useContext(DropdownMenuSubOpenKey, (provided?) =>
    provided === undefined ? closed : provided,
  );
  const contentId = useContext(DropdownMenuSubContentIdKey, (provided?) => provided);

  return (
    <button
      type="button"
      role="menuitem"
      disabled={disabled}
      tabIndex={-1}
      aria-haspopup="menu"
      aria-expanded={open.value ? "true" : "false"}
      aria-controls={contentId}
      data-menu-item="true"
      data-menu-sub-trigger="true"
      data-state={open.value ? "open" : "closed"}
      data-disabled={disabled ? "" : undefined}
      class={[itemBase, subTriggerOpen, inset ? "pl-8" : null, className]}
      style={style}
      {...attributes}
    >
      <Slot />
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
});
//# sourceMappingURL=DropdownMenuSubTrigger.tsx.map
