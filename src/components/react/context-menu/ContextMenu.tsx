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
  useMemo,
  useRef,
  useState,
} from "react";

export interface ContextMenuPosition {
  x: number;
  y: number;
}

export interface ContextMenuSlots {
  children?: ReactNode;
}

export type ContextMenuAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

const scope = "[data-context-menu]";

export const ContextMenuOpenKey = createContext<{ readonly value: boolean } | undefined>(undefined);

export const ContextMenuPositionKey = createContext<
  { readonly value: ContextMenuPosition } | undefined
>(undefined);

export default function ContextMenu({
  children,
  className,
  style,
  onContextMenu,
  onClick: onClick_1,
  onKeyDown,
  ref,
  ...attributes
}: ContextMenuSlots & ContextMenuAttributes) {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const openRef = useRef(open);
  const [position, setPosition] = useState<ContextMenuPosition>({ x: 0, y: 0 });
  const positionRef = useRef(position);
  const isOpen = useMemo(() => open, [open]);
  const at = useMemo(() => position, [position]);
  const contextMenuOpenValue = refObject(isOpen);
  const contextMenuPositionValue = refObject(at);

  const previousOpen = useRef(open);
  const onOpenChange = useEffectEvent((value: typeof open) => {
    if (value) focusFirstItem(ownPart(root.current, "[data-menu-content]", scope));
  });
  useEffect(() => {
    const previous = previousOpen.current;
    if (Object.is(previous, open)) return;
    previousOpen.current = open;
    onOpenChange(open);
  }, [open]);

  const [onDocumentClick] = useState(() => (event: MouseEvent) => {
    const target = event.target;
    if (
      openRef.current &&
      target instanceof Node &&
      !ownPart(root.current, "[data-menu-content]", scope)?.contains(target)
    ) {
      openRef.current = false;
      setOpen(openRef.current);
    }
  });

  const onMount = useEffectEvent(() => document.addEventListener("click", onDocumentClick));
  useEffect(() => {
    onMount();
  }, []);

  const onUnmount = useEffectEvent(() => document.removeEventListener("click", onDocumentClick));
  useEffect(() => () => onUnmount(), []);

  function onContextmenu(event: ReactMouseEvent) {
    if (!ownTarget(event.target, event.currentTarget, "[data-context-menu-trigger]", scope)) return;
    positionRef.current = { x: event.clientX, y: event.clientY };
    setPosition(positionRef.current);
    openRef.current = true;
    setOpen(openRef.current);
  }

  function onClick(event: ReactMouseEvent) {
    if (closesMenu(event.target, root.current)) {
      openRef.current = false;
      setOpen(openRef.current);
    }
  }

  function onKeydown(event: KeyboardEvent) {
    if (!openRef.current) return;
    if ((event.key === "Escape" && !inSubmenu(event.target, root.current)) || event.key === "Tab") {
      openRef.current = false;
      setOpen(openRef.current);
    }
  }

  const rootRef = useMemo(() => mergeRefs(root, ref), [root, ref]);

  return (
    <ContextMenuOpenKey value={contextMenuOpenValue}>
      <ContextMenuPositionKey value={contextMenuPositionValue}>
        <div
          ref={rootRef}
          role="presentation"
          className={cx("relative", className)}
          data-context-menu="true"
          data-state={isOpen ? "open" : "closed"}
          onContextMenu={(event) => {
            onContextmenu(event);
            onContextMenu?.(event);
          }}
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
      </ContextMenuPositionKey>
    </ContextMenuOpenKey>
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
//# sourceMappingURL=ContextMenu.tsx.map
