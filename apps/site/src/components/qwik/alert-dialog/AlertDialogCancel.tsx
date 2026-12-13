import { buttonClasses } from "../button/styles";
import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export interface AlertDialogCancelProps {
  disabled?: boolean;
}

export default component$<
  AlertDialogCancelProps &
    Omit<PropsOf<"button">, "disabled" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ disabled = false, class: className, style, ...attributes }) => {
  return (
    <button
      type="button"
      class={[buttonClasses("outline", "sm"), className]}
      disabled={disabled}
      data-alert-dialog-cancel="true"
      style={style}
      {...attributes}
    >
      <Slot />
    </button>
  );
});
//# sourceMappingURL=AlertDialogCancel.tsx.map
