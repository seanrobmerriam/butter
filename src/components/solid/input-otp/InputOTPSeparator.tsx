import HugeIcon from "../icon/HugeIcon";
import { CircleIcon } from "../icon/icons";
import { type ComponentProps, type JSX, children, splitProps } from "solid-js";

export interface InputOTPSeparatorSlots {
  children?: JSX.Element;
}

export default function InputOTPSeparator(
  props: InputOTPSeparatorSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const content = children(() => props.children);
  return (
    <div
      class={
        props.class
          ? `flex items-center justify-center text-muted-foreground ${props.class}`
          : "flex items-center justify-center text-muted-foreground"
      }
      role="separator"
      aria-orientation="vertical"
      data-otp-separator="true"
      {...others}
    >
      {content() ?? <HugeIcon icon={CircleIcon} class="size-4" />}
    </div>
  );
}
//# sourceMappingURL=InputOTPSeparator.tsx.map
