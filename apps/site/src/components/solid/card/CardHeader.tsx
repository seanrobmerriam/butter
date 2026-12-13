import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface CardHeaderSlots {
  children?: JSX.Element;
}

export default function CardHeader(
  props: CardHeaderSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <div
      class={
        props.class
          ? `@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 p-6 has-[data-slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6 [&>[data-slot=card-action]]:self-center [[data-size=sm]_&]:p-4 ${props.class}`
          : "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 p-6 has-[data-slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6 [&>[data-slot=card-action]]:self-center [[data-size=sm]_&]:p-4"
      }
      data-slot="card-header"
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=CardHeader.tsx.map
