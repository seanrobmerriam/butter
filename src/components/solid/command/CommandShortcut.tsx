import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface CommandShortcutSlots {
  children?: JSX.Element;
}

export default function CommandShortcut(
  props: CommandShortcutSlots &
    Omit<ComponentProps<"span">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  return (
    <span
      class={
        props.class
          ? `ml-auto text-xs tracking-widest text-muted-foreground ${props.class}`
          : "ml-auto text-xs tracking-widest text-muted-foreground"
      }
      data-command-shortcut="true"
      {...others}
    >
      {props.children}
    </span>
  );
}
//# sourceMappingURL=CommandShortcut.tsx.map
