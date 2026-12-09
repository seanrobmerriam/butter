import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import { ownPart, ownTarget } from "../lib/dom";
import { closesMenu, focusFirstItem, inSubmenu } from "../lib/menu";
import {
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  createContext,
  useEffect,
  useEffectEvent,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export interface DropdownMenuProps {
  /** When true, selecting an item does not close the menu (e.g. color pickers). */
  keepOpen?: boolean;
}

export interface DropdownMenuModels {
  open?: boolean;
  onOpenChange?: (value: boolean) => void;
}

export interface DropdownMenuSlots {
  children?: ReactNode;
}

export type DropdownMenuAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "keepOpen" | "open" | "onOpenChange" | "children"
>;

const scope = "[data-dropdown]";

export const DropdownMenuOpenKey = createContext<{ readonly value: boolean } | undefined>(
  undefined,
);

export const DropdownMenuContentIdKey = createContext<string | undefined>(undefined);

export default function DropdownMenu({
  keepOpen = false,
  open: openProp,
  onOpenChange,
  children,
  className,
  style,
  onClick: onClick_1,
  onKeyDown,
  ref,
  ...attributes
}: DropdownMenuProps & DropdownMenuModels & DropdownMenuSlots & DropdownMenuAttributes) {
  const [localOpen, setLocalOpen] = useState<{ value: boolean }>({ value: false });
  const open = openProp === undefined ? localOpen.value : openProp;
  const openRef = useRef(open);

  useLayoutEffect(() => {
    openRef.current = open;
  });

  const root = useRef<HTMLDivElement>(null);
  const id = `uf-id-${useId()}`;
  const isOpen = useMemo(() => open, [open]);
  const dropdownMenuOpenValue = refObject(isOpen);
  const [dropdownMenuContentIdValue] = useState(`${id}-content`);

  const previousOpen = useRef(open);
  const onOpenChange_1 = useEffectEvent((value: typeof open) => {
    if (value) focusFirstItem(ownPart(root.current, "[data-menu-content]", scope));
  });
  useEffect(() => {
    const previous = previousOpen.current;
    if (Object.is(previous, open)) return;
    previousOpen.current = open;
    onOpenChange_1(open);
  }, [open]);

  const [onDocumentClick] = useState(() => (event: MouseEvent) => {
    const target = event.target;
    if (openRef.current && target instanceof Node && !root.current?.contains(target)) {
      openRef.current = false;
      setLocalOpen({ value: openRef.current });
      onOpenChange?.(openRef.current);
    }
  });

  const onMount = useEffectEvent(() => document.addEventListener("click", onDocumentClick));
  useEffect(() => {
    onMount();
  }, []);

  const onUnmount = useEffectEvent(() => document.removeEventListener("click", onDocumentClick));
  useEffect(() => () => onUnmount(), []);

  function onClick(event: ReactMouseEvent) {
    if (ownTarget(event.target, event.currentTarget, "[data-menu-trigger]", scope)) {
      openRef.current = !openRef.current;
      setLocalOpen({ value: openRef.current });
      onOpenChange?.(openRef.current);
    } else if (!keepOpen && closesMenu(event.target, root.current)) {
      openRef.current = false;
      setLocalOpen({ value: openRef.current });
      onOpenChange?.(openRef.current);
    }
  }

  function onKeydown(event: KeyboardEvent) {
    if (!openRef.current) return;
    if (event.key === "Escape" && !inSubmenu(event.target, root.current)) {
      openRef.current = false;
      setLocalOpen({ value: openRef.current });
      onOpenChange?.(openRef.current);
      ownPart(root.current, "[data-menu-trigger]", scope)?.focus();
    } else if (event.key === "Tab") {
      openRef.current = false;
      setLocalOpen({ value: openRef.current });
      onOpenChange?.(openRef.current);
    }
  }

  const rootRef = useMemo(() => mergeRefs(root, ref), [root, ref]);

  return (
    <DropdownMenuOpenKey value={dropdownMenuOpenValue}>
      <DropdownMenuContentIdKey value={dropdownMenuContentIdValue}>
        <div
          ref={rootRef}
          role="presentation"
          className={cx("relative inline-block text-left", className)}
          data-dropdown="true"
          data-state={isOpen ? "open" : "closed"}
          onClick={(event) => {
            onClick(event);
            onClick_1?.(event);
          }}
          onKeyDown={(event) => {
            onKeydown(event);
            onKeyDown?.(event);
          }}
          style={style}
          {...attributes}
        >
          {children}
        </div>
      </DropdownMenuContentIdKey>
    </DropdownMenuOpenKey>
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
//# sourceMappingURL=DropdownMenu.tsx.map
