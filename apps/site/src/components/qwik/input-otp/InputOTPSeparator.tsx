import HugeIcon from "../icon/HugeIcon";
import { CircleIcon } from "../icon/icons";
import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export default component$<
  Omit<PropsOf<"div">, "class" | "style"> & { class?: ClassList; style?: CSSProperties }
>(({ class: className, style, ...attributes }) => {
  return (
    <div
      class={["flex items-center justify-center text-muted-foreground", className]}
      role="separator"
      aria-orientation="vertical"
      data-otp-separator="true"
      style={style}
      {...attributes}
    >
      <Slot>
        <HugeIcon icon={CircleIcon} class={["size-4"]} />
      </Slot>
    </div>
  );
});
//# sourceMappingURL=InputOTPSeparator.tsx.map
