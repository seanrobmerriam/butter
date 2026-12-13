import { cx } from "../_unframework/cx";
import { buttonClasses } from "../button/styles";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";

export interface AlertDialogCancelProps {
  disabled?: boolean;
}

export interface AlertDialogCancelSlots {
  children?: JSX.Element;
}

export default function AlertDialogCancel(
  rawProps: AlertDialogCancelProps &
    AlertDialogCancelSlots &
    Omit<ComponentProps<"button">, "disabled" | "children" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const props = mergeProps({ disabled: false } satisfies Partial<AlertDialogCancelProps>, rawProps);
  const [, others] = splitProps(props, ["disabled", "children", "class"]);

  return (
    <button
      type="button"
      class={cx(buttonClasses("outline", "sm"), props.class)}
      disabled={props.disabled}
      data-alert-dialog-cancel="true"
      {...others}
    >
      {props.children}
    </button>
  );
}
//# sourceMappingURL=AlertDialogCancel.tsx.map
