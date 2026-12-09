import { cx } from "../_unframework/cx";
import { buttonClasses } from "../button/styles";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";

export interface AlertDialogActionProps {
  variant?: "default" | "destructive";
  disabled?: boolean;
}

export interface AlertDialogActionSlots {
  children?: JSX.Element;
}

export default function AlertDialogAction(
  rawProps: AlertDialogActionProps &
    AlertDialogActionSlots &
    Omit<ComponentProps<"button">, "variant" | "disabled" | "children" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const props = mergeProps(
    { variant: "default", disabled: false } satisfies Partial<AlertDialogActionProps>,
    rawProps,
  );
  const [, others] = splitProps(props, ["variant", "disabled", "children", "class"]);

  return (
    <button
      type="button"
      class={cx(buttonClasses(props.variant, "sm"), props.class)}
      disabled={props.disabled}
      data-alert-dialog-action="true"
      {...others}
    >
      {props.children}
    </button>
  );
}
//# sourceMappingURL=AlertDialogAction.tsx.map
