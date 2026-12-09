import { cx } from "../_unframework/cx";
import { listen } from "../_unframework/listen";
import { mergeRefs } from "../_unframework/mergeRefs";
import {
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type ReactNode,
  createContext,
  useEffect,
  useEffectEvent,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";

export interface TooltipSlots {
  children?: ReactNode;
}

export type TooltipAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

export const TooltipOpenKey = createContext<{ readonly value: boolean } | undefined>(undefined);

export const TooltipContentIdKey = createContext<string | undefined>(undefined);

export default function Tooltip({
  children,
  className,
  style,
  onMouseEnter,
  onMouseLeave,
  onKeyDown,
  ref,
  ...attributes
}: TooltipSlots & TooltipAttributes) {
  const [open, setOpen] = useState(false);
  const openRef = useRef(open);
  const [timer, setTimer] = useState<ReturnType<typeof setTimeout> | null>(null);
  const timerRef = useRef(timer);
  const id = `uf-id-${useId()}`;
  const isOpen = useMemo(() => open, [open]);
  const tooltipOpenValue = refObject(isOpen);
  const [tooltipContentIdValue] = useState(`${id}-content`);

  function clearTimer() {
    if (timerRef.current !== null) clearTimeout(timerRef.current);
    timerRef.current = null;
    setTimer(timerRef.current);
  }

  function show() {
    clearTimer();
    timerRef.current = setTimeout(() => {
      openRef.current = true;
      setOpen(openRef.current);
    }, 0);
    setTimer(timerRef.current);
  }

  function hide() {
    clearTimer();
    timerRef.current = setTimeout(() => {
      openRef.current = false;
      setOpen(openRef.current);
    }, 0);
    setTimer(timerRef.current);
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      clearTimer();
      openRef.current = false;
      setOpen(openRef.current);
    }
  }

  const onUnmount = useEffectEvent(() => clearTimer());
  useEffect(() => () => onUnmount(), []);

  const [divListeners] = useState(() => (element: Element | null) => {
    const cleanups = [
      listen(element, "focusin", () => show()),
      listen(element, "focusout", () => hide()),
    ];
    return () => {
      for (const cleanup of cleanups) cleanup();
    };
  });

  const rootRef = useMemo(() => mergeRefs(divListeners, ref), [divListeners, ref]);

  return (
    <TooltipOpenKey value={tooltipOpenValue}>
      <TooltipContentIdKey value={tooltipContentIdValue}>
        <div
          role="presentation"
          className={cx("relative inline-block", className)}
          data-tooltip="true"
          data-state={isOpen ? "open" : "closed"}
          onMouseEnter={(event) => {
            show();
            onMouseEnter?.(event);
          }}
          onMouseLeave={(event) => {
            hide();
            onMouseLeave?.(event);
          }}
          ref={rootRef}
          onKeyDown={(event) => {
            onKeydown(event);
            onKeyDown?.(event);
          }}
          style={style}
          {...attributes}
        >
          {children}
        </div>
      </TooltipContentIdKey>
    </TooltipOpenKey>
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
//# sourceMappingURL=Tooltip.tsx.map
