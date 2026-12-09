import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface KbdSlots {
  children?: JSX.Element;
}

export default function Kbd(
  props: KbdSlots &
    Omit<ComponentProps<"kbd">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <kbd
      class={
        props.class
          ? `inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded border border-border bg-muted font-mono text-[10px] font-medium text-muted-foreground select-none ${props.class}`
          : "inline-flex items-center justify-center h-5 min-w-5 px-1.5 rounded border border-border bg-muted font-mono text-[10px] font-medium text-muted-foreground select-none"
      }
      {...others}
    >
      {props.children}
    </kbd>
  );
}
//# sourceMappingURL=Kbd.tsx.map
