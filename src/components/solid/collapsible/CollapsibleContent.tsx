import { cx } from "../_unframework/cx";
import { CollapsibleContentIdKey, CollapsibleOpenKey } from "./Collapsible";
import { type ComponentProps, type JSX, createMemo, splitProps, useContext } from "solid-js";

export interface CollapsibleContentSlots {
  children?: JSX.Element;
}

export default function CollapsibleContent(
  props: CollapsibleContentSlots &
    Omit<ComponentProps<"div">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  const closed = createMemo(() => false);
  const open = useContext(CollapsibleOpenKey) ?? {
    get value() {
      return closed();
    },
  };
  const id = useContext(CollapsibleContentIdKey);

  return (
    <div
      id={id}
      class={cx("overflow-hidden", open.value ? null : "hidden", props.class)}
      data-collapsible-content="true"
      data-state={open.value ? "open" : "closed"}
      {...others}
    >
      {props.children}
    </div>
  );
}
//# sourceMappingURL=CollapsibleContent.tsx.map
