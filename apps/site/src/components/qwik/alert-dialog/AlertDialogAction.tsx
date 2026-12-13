import { buttonClasses } from "../button/styles";
import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export interface AlertDialogActionProps {
  variant?: "default" | "destructive";
  disabled?: boolean;
}

export default component$<
  AlertDialogActionProps &
    Omit<PropsOf<"button">, "variant" | "disabled" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ variant = "default", disabled = false, class: className, style, ...attributes }) => {
  return (
    <button
      type="button"
      class={[buttonClasses(variant, "sm"), className]}
      disabled={disabled}
      data-alert-dialog-action="true"
      style={style}
      {...attributes}
    >
      <Slot />
    </button>
  );
});
//# sourceMappingURL=AlertDialogAction.tsx.map
