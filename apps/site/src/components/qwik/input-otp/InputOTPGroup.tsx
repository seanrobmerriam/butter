import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <div
      class={[
        "flex items-center [&>[data-otp-slot-wrapper]:not(:first-child):not(:last-child)_[data-otp-slot]]:rounded-none [&>[data-otp-slot-wrapper]:first-child:not(:last-child)_[data-otp-slot]]:rounded-r-none [&>[data-otp-slot-wrapper]:last-child:not(:first-child)_[data-otp-slot]]:rounded-l-none [&>[data-otp-slot-wrapper]:not(:first-child)_[data-otp-slot]]:-ml-px",
        className,
      ]}
      data-otp-group="true"
      role="group"
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=InputOTPGroup.tsx.map
