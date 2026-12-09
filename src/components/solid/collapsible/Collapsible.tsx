import { ownTarget } from "../lib/dom";
import {
  type ComponentProps,
  type JSX,
  createContext,
  createMemo,
  createSignal,
  createUniqueId,
  splitProps,
} from "solid-js";

export interface CollapsibleModels {
  open?: boolean;
  onOpenChange?: (value: boolean) => void;
}

export interface CollapsibleSlots {
  children?: JSX.Element;
}

export const CollapsibleOpenKey = createContext<{ readonly value: boolean }>();

export const CollapsibleContentIdKey = createContext<string>();

const scope = "[data-collapsible]";

export default function Collapsible(
  props: CollapsibleModels &
    CollapsibleSlots &
    Omit<ComponentProps<"div">, "children" | "open" | "style" | "onClick"> & {
      style?: JSX.CSSProperties;
      onClick?: Extract<ComponentProps<"div">["onClick"], (event: never) => void>;
    },
) {
  const [, others] = splitProps(props, ["children", "open", "onOpenChange", "class", "onClick"]);

  const [localOpen, setLocalOpen] = createSignal<boolean>(false);
  const open = () => (props.open === undefined ? localOpen() : props.open);

  function setOpen(next: boolean) {
    setLocalOpen(next);
    props.onOpenChange?.(next);
  }

  const id = `uf-id-${createUniqueId()}`;
  const isOpen = createMemo(() => open());

  function onClick(event: MouseEvent) {
    if (ownTarget(event.target, event.currentTarget, "[data-collapsible-trigger]", scope))
      setOpen(!open());
  }

  return (
    <CollapsibleOpenKey.Provider
      value={{
        get value() {
          return isOpen();
        },
      }}
    >
      <CollapsibleContentIdKey.Provider value={`${id}-content`}>
        <div
          role="presentation"
          class={props.class ? `w-full ${props.class}` : "w-full"}
          data-collapsible="true"
          data-state={isOpen() ? "open" : "closed"}
          onClick={(event) => {
            onClick(event);
            props.onClick?.(event);
          }}
          {...others}
        >
          {props.children}
        </div>
      </CollapsibleContentIdKey.Provider>
    </CollapsibleOpenKey.Provider>
  );
}
//# sourceMappingURL=Collapsible.tsx.map
