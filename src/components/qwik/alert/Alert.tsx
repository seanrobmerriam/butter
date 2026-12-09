import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export type AlertVariant = "default" | "destructive" | "success" | "warning" | "info";

export interface AlertProps {
  variant?: AlertVariant;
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

export default component$<
  AlertProps &
    Omit<PropsOf<"div">, "variant" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ variant = "default", class: className, style, ...attributes }) => {
  return (
    <div
      role="alert"
      class={[baseStyles, variantStyles[variant], className]}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=Alert.tsx.map
