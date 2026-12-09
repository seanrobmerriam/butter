import { cx } from "../_unframework/cx";
import { ownTarget } from "../lib/dom";
import {
  type ComponentPropsWithRef,
  type MouseEvent,
  type ReactNode,
  createContext,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export interface CollapsibleModels {
  open?: boolean;
  onOpenChange?: (value: boolean) => void;
}

export interface CollapsibleSlots {
  children?: ReactNode;
}

export type CollapsibleAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "open" | "onOpenChange" | "children"
>;

const scope = "[data-collapsible]";

export const CollapsibleOpenKey = createContext<{ readonly value: boolean } | undefined>(undefined);

export const CollapsibleContentIdKey = createContext<string | undefined>(undefined);

export default function Collapsible({
  open: openProp,
  onOpenChange,
  children,
  className,
  style,
  onClick: onClick_1,
  ...attributes
}: CollapsibleModels & CollapsibleSlots & CollapsibleAttributes) {
  const [localOpen, setLocalOpen] = useState<{ value: boolean }>({ value: false });
  const open = openProp === undefined ? localOpen.value : openProp;
  const openRef = useRef(open);

  useLayoutEffect(() => {
    openRef.current = open;
  });

  const id = `uf-id-${useId()}`;
  const isOpen = useMemo(() => open, [open]);
  const collapsibleOpenValue = refObject(isOpen);
  const [collapsibleContentIdValue] = useState(`${id}-content`);

  function onClick(event: MouseEvent) {
    if (ownTarget(event.target, event.currentTarget, "[data-collapsible-trigger]", scope)) {
      openRef.current = !openRef.current;
      setLocalOpen({ value: openRef.current });
      onOpenChange?.(openRef.current);
    }
  }

  return (
    <CollapsibleOpenKey value={collapsibleOpenValue}>
      <CollapsibleContentIdKey value={collapsibleContentIdValue}>
        <div
          role="presentation"
          className={cx("w-full", className)}
          data-collapsible="true"
          data-state={isOpen ? "open" : "closed"}
          onClick={(event) => {
            onClick(event);
            onClick_1?.(event);
          }}
          style={style}
          {...attributes}
        >
          {children}
        </div>
      </CollapsibleContentIdKey>
    </CollapsibleOpenKey>
  );
}

/** A provided ref as its consumers read it: a `value` getter over the state. */
function refObject<T>(value: T): { readonly value: T } {
  return {
    get value() {
      return value;
    },
  };
}
//# sourceMappingURL=Collapsible.tsx.map
