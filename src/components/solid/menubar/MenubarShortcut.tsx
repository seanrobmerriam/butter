import { type ComponentProps, type JSX, splitProps } from "solid-js";

export interface MenubarShortcutSlots {
  children?: JSX.Element;
}

export default function MenubarShortcut(
  props: MenubarShortcutSlots &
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
      {...others}
    >
      {props.children}
    </span>
  );
}
//# sourceMappingURL=MenubarShortcut.tsx.map
