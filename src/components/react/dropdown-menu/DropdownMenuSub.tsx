import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import { ownPart, ownTarget } from "../lib/dom";
import { focusFirstItem } from "../lib/menu";
import {
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  createContext,
  useEffect,
  useEffectEvent,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";

export interface DropdownMenuSubSlots {
  children?: ReactNode;
}

export type DropdownMenuSubAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

const scope = "[data-menu-sub]";

export const DropdownMenuSubOpenKey = createContext<{ readonly value: boolean } | undefined>(
  undefined,
);

export const DropdownMenuSubContentIdKey = createContext<string | undefined>(undefined);

export default function DropdownMenuSub({
  children,
  className,
  style,
  onMouseEnter,
  onMouseLeave,
  onClick: onClick_1,
  onKeyDown,
  ref,
  ...attributes
}: DropdownMenuSubSlots & DropdownMenuSubAttributes) {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const openRef = useRef(open);
  const [byKey, setByKey] = useState(false);
  const byKeyRef = useRef(byKey);
  const [timer, setTimer] = useState<ReturnType<typeof setTimeout> | null>(null);
  const timerRef = useRef(timer);
  const id = `uf-id-${useId()}`;
  const isOpen = useMemo(() => open, [open]);
  const dropdownMenuSubOpenValue = refObject(isOpen);
  const [dropdownMenuSubContentIdValue] = useState(`${id}-content`);

  const previousOpen = useRef(open);
  const onOpenChange = useEffectEvent((value: typeof open) => {
    if (value && byKeyRef.current)
      focusFirstItem(ownPart(root.current, "[data-menu-sub-content]", scope));
  });
  useEffect(() => {
    const previous = previousOpen.current;
    if (Object.is(previous, open)) return;
    previousOpen.current = open;
    onOpenChange(open);
  }, [open]);

  function clearTimer() {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    timerRef.current = null;
    setTimer(timerRef.current);
  }

  function show() {
    clearTimer();
    byKeyRef.current = false;
    setByKey(byKeyRef.current);
    openRef.current = true;
    setOpen(openRef.current);
  }

  function hide() {
    clearTimer();
    timerRef.current = setTimeout(() => {
      openRef.current = false;
      setOpen(openRef.current);
    }, 100);
    setTimer(timerRef.current);
  }

  function onClick(event: MouseEvent) {
    if (ownTarget(event.target, event.currentTarget, "[data-menu-sub-trigger]", scope)) {
      byKeyRef.current = event.detail === 0;
      setByKey(byKeyRef.current);
      openRef.current = true;
      setOpen(openRef.current);
    }
  }

  function onKeydown(event: KeyboardEvent) {
    const self = event.currentTarget;
    if (
      event.key === "ArrowRight" &&
      ownTarget(event.target, self, "[data-menu-sub-trigger]", scope)
    ) {
      byKeyRef.current = true;
      setByKey(byKeyRef.current);
      openRef.current = true;
      setOpen(openRef.current);
    } else if (
      (event.key === "ArrowLeft" || event.key === "Escape") &&
      ownTarget(event.target, self, "[data-menu-sub-content]", scope)
    ) {
      openRef.current = false;
      setOpen(openRef.current);
      ownPart(root.current, "[data-menu-sub-trigger]", scope)?.focus();
    }
  }

  const onUnmount = useEffectEvent(() => clearTimer());
  useEffect(() => () => onUnmount(), []);

  const rootRef = useMemo(() => mergeRefs(root, ref), [root, ref]);

  return (
    <DropdownMenuSubOpenKey value={dropdownMenuSubOpenValue}>
      <DropdownMenuSubContentIdKey value={dropdownMenuSubContentIdValue}>
        <div
          ref={rootRef}
          role="presentation"
          className={cx("relative", className)}
          data-menu-sub="true"
          data-state={isOpen ? "open" : "closed"}
          onMouseEnter={(event) => {
            show();
            onMouseEnter?.(event);
          }}
          onMouseLeave={(event) => {
            hide();
            onMouseLeave?.(event);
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
      </DropdownMenuSubContentIdKey>
    </DropdownMenuSubOpenKey>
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
//# sourceMappingURL=DropdownMenuSub.tsx.map
