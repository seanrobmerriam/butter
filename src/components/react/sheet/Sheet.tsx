import { mergeRefs } from "../_unframework/mergeRefs";
import {
  activeElement,
  focusFirst,
  inOwnModal,
  lockScroll,
  ownPart,
  ownTarget,
  unlockScroll,
} from "../lib/dom";
import {
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type MouseEvent,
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

export interface SheetIds {
  content: string;
  title: string;
  description: string;
}

export interface SheetProps {
  /** Milliseconds the panel takes to slide in and out. */
  duration?: number;
}

export interface SheetModels {
  open?: boolean;
  onOpenChange?: (value: boolean) => void;
}

export interface SheetSlots {
  children?: ReactNode;
}

export type SheetAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "duration" | "open" | "onOpenChange" | "children"
>;

const scope = "[data-sheet]";

export const SheetOpenKey = createContext<{ readonly value: boolean } | undefined>(undefined);

export const SheetIdsKey = createContext<SheetIds | undefined>(undefined);

export const SheetDurationKey = createContext<{ readonly value: number } | undefined>(undefined);

export default function Sheet({
  duration = 500,
  open: openProp,
  onOpenChange,
  children,
  className,
  style,
  onClick: onClick_1,
  onKeyDown,
  ref,
  ...attributes
}: SheetProps & SheetModels & SheetSlots & SheetAttributes) {
  const [localOpen, setLocalOpen] = useState<{ value: boolean }>({ value: false });
  const open = openProp === undefined ? localOpen.value : openProp;
  const openRef = useRef(open);

  useLayoutEffect(() => {
    openRef.current = open;
  });

  const root = useRef<HTMLDivElement>(null);
  const [returnFocus, setReturnFocus] = useState<HTMLElement | null>(null);
  const returnFocusRef = useRef(returnFocus);
  const id = `uf-id-${useId()}`;
  const isOpen = useMemo(() => open, [open]);
  const slideDuration = useMemo(() => duration, [duration]);
  const sheetOpenValue = refObject(isOpen);
  const sheetDurationValue = refObject(slideDuration);
  const [sheetIdsValue] = useState({
    content: `${id}-content`,
    title: `${id}-title`,
    description: `${id}-description`,
  });

  const previousOpen = useRef(open);
  const onOpenChange_1 = useEffectEvent((value: typeof open) => {
    if (value) {
      returnFocusRef.current = activeElement();
      setReturnFocus(returnFocusRef.current);
      lockScroll();
      focusFirst(ownPart(root.current, "[data-sheet-content]", scope));
    } else {
      unlockScroll();
      returnFocusRef.current?.focus();
      returnFocusRef.current = null;
      setReturnFocus(returnFocusRef.current);
    }
  });
  useEffect(() => {
    const previous = previousOpen.current;
    if (Object.is(previous, open)) return;
    previousOpen.current = open;
    onOpenChange_1(open);
  }, [open]);

  const onUnmount = useEffectEvent(() => {
    if (openRef.current) unlockScroll();
  });
  useEffect(() => () => onUnmount(), []);

  function onClick(event: MouseEvent) {
    const target = event.target;
    const self = event.currentTarget;
    if (ownTarget(target, self, "[data-sheet-trigger]", scope)) {
      openRef.current = true;
      setLocalOpen({ value: openRef.current });
      onOpenChange?.(openRef.current);
    } else if (
      ownTarget(target, self, "[data-sheet-close]", scope) ||
      ownTarget(target, self, "[data-sheet-overlay]", scope)
    ) {
      openRef.current = false;
      setLocalOpen({ value: openRef.current });
      onOpenChange?.(openRef.current);
    }
  }

  function onKeydown(event: KeyboardEvent) {
    if (
      event.key === "Escape" &&
      openRef.current &&
      inOwnModal(event.target, ownPart(root.current, "[data-sheet-content]", scope))
    ) {
      openRef.current = false;
      setLocalOpen({ value: openRef.current });
      onOpenChange?.(openRef.current);
    }
  }

  const rootRef = useMemo(() => mergeRefs(root, ref), [root, ref]);

  return (
    <SheetOpenKey value={sheetOpenValue}>
      <SheetDurationKey value={sheetDurationValue}>
        <SheetIdsKey value={sheetIdsValue}>
          <div
            ref={rootRef}
            role="presentation"
            data-sheet="true"
            data-state={isOpen ? "open" : "closed"}
            onClick={(event) => {
              onClick(event);
              onClick_1?.(event);
            }}
            onKeyDown={(event) => {
              onKeydown(event);
              onKeyDown?.(event);
            }}
            className={className}
            style={style}
            {...attributes}
          >
            {children}
          </div>
        </SheetIdsKey>
      </SheetDurationKey>
    </SheetOpenKey>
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
//# sourceMappingURL=Sheet.tsx.map
