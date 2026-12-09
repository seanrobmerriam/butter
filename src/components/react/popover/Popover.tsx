import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import { focusFirst, ownPart, ownTarget } from "../lib/dom";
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

export interface PopoverModels {
  open?: boolean;
  onOpenChange?: (value: boolean) => void;
}

export interface PopoverSlots {
  children?: ReactNode;
}

export type PopoverAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "open" | "onOpenChange" | "children"
>;

const scope = "[data-popover]";

export const PopoverOpenKey = createContext<{ readonly value: boolean } | undefined>(undefined);

export const PopoverContentIdKey = createContext<string | undefined>(undefined);

export default function Popover({
  open: openProp,
  onOpenChange,
  children,
  className,
  style,
  onClick: onClick_1,
  onKeyDown,
  ref,
  ...attributes
}: PopoverModels & PopoverSlots & PopoverAttributes) {
  const [localOpen, setLocalOpen] = useState<{ value: boolean }>({ value: false });
  const open = openProp === undefined ? localOpen.value : openProp;
  const openRef = useRef(open);

  useLayoutEffect(() => {
    openRef.current = open;
  });

  const root = useRef<HTMLDivElement>(null);
  const id = `uf-id-${useId()}`;
  const isOpen = useMemo(() => open, [open]);
  const popoverOpenValue = refObject(isOpen);
  const [popoverContentIdValue] = useState(`${id}-content`);

  const previousOpen = useRef(open);
  const onOpenChange_1 = useEffectEvent((value: typeof open) => {
    if (value) focusFirst(ownPart(root.current, "[data-popover-content]", scope));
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
    if (ownTarget(event.target, event.currentTarget, "[data-popover-trigger]", scope)) {
      openRef.current = !openRef.current;
      setLocalOpen({ value: openRef.current });
      onOpenChange?.(openRef.current);
    }
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === "Escape" && openRef.current) {
      openRef.current = false;
      setLocalOpen({ value: openRef.current });
      onOpenChange?.(openRef.current);
      ownPart(root.current, "[data-popover-trigger]", scope)?.focus();
    }
  }

  const rootRef = useMemo(() => mergeRefs(root, ref), [root, ref]);

  return (
    <PopoverOpenKey value={popoverOpenValue}>
      <PopoverContentIdKey value={popoverContentIdValue}>
        <div
          ref={rootRef}
          role="presentation"
          className={cx("relative inline-block", className)}
          data-popover="true"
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
      </PopoverContentIdKey>
    </PopoverOpenKey>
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
//# sourceMappingURL=Popover.tsx.map
