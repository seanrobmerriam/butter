import { cx } from "../_unframework/cx";
import { type ComponentProps, type JSX, mergeProps, splitProps } from "solid-js";

export type AlertVariant = "default" | "destructive" | "success" | "warning" | "info";

export interface AlertProps {
  variant?: AlertVariant;
}

export interface AlertSlots {
  children?: JSX.Element;
}

const baseStyles =
  "relative w-full rounded-lg p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4";
const variantStyles: Record<AlertVariant, string> = {
  default: "bg-muted/80 text-foreground [&>svg]:text-foreground",
  destructive: "bg-destructive/5 text-foreground [&>svg]:text-destructive",
  success: "bg-success/5 text-foreground [&>svg]:text-success",
  warning: "bg-warning/5 text-foreground [&>svg]:text-warning",
  info: "bg-info/5 text-foreground [&>svg]:text-info",
};

export default function Alert(
  rawProps: AlertProps &
    AlertSlots &
    Omit<ComponentProps<"div">, "variant" | "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const props = mergeProps({ variant: "default" } satisfies Partial<AlertProps>, rawProps);
  const [, others] = splitProps(props, ["variant", "children", "class"]);

  return (
    <div role="alert" class={cx(baseStyles, variantStyles[props.variant], props.class)} {...others}>
      {props.children}
    </div>
  );
}
//# sourceMappingURL=Alert.tsx.map
