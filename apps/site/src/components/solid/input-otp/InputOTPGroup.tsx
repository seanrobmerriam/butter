import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface InputOTPGroupSlots {
  children?: JSX.Element;
}

export default function InputOTPGroup(
  props: InputOTPGroupSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `flex items-center [&>[data-otp-slot-wrapper]:not(:first-child):not(:last-child)_[data-otp-slot]]:rounded-none [&>[data-otp-slot-wrapper]:first-child:not(:last-child)_[data-otp-slot]]:rounded-r-none [&>[data-otp-slot-wrapper]:last-child:not(:first-child)_[data-otp-slot]]:rounded-l-none [&>[data-otp-slot-wrapper]:not(:first-child)_[data-otp-slot]]:-ml-px ${props.class}`
          : "flex items-center [&>[data-otp-slot-wrapper]:not(:first-child):not(:last-child)_[data-otp-slot]]:rounded-none [&>[data-otp-slot-wrapper]:first-child:not(:last-child)_[data-otp-slot]]:rounded-r-none [&>[data-otp-slot-wrapper]:last-child:not(:first-child)_[data-otp-slot]]:rounded-l-none [&>[data-otp-slot-wrapper]:not(:first-child)_[data-otp-slot]]:-ml-px"
      }
      data-otp-group="true"
      role="group"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=InputOTPGroup.tsx.map
