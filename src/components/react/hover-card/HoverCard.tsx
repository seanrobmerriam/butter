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
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export interface HoverCardProps {
  /** Milliseconds the pointer or focus rests on the trigger before the card opens. */
  openDelay?: number;
  /** Milliseconds after the pointer or focus leaves before the card closes. */
  closeDelay?: number;
}

export interface HoverCardSlots {
  children?: ReactNode;
}

export type HoverCardAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "openDelay" | "closeDelay" | "children"
>;

export const HoverCardOpenKey = createContext<{ readonly value: boolean } | undefined>(undefined);

export const HoverCardContentIdKey = createContext<string | undefined>(undefined);

export default function HoverCard({
  openDelay = 200,
  closeDelay = 300,
  children,
  className,
  style,
  onMouseEnter,
  onMouseLeave,
  onKeyDown,
  ref,
  ...attributes
}: HoverCardProps & HoverCardSlots & HoverCardAttributes) {
  const openDelayRef = useRef(openDelay);
  const closeDelayRef = useRef(closeDelay);
  useLayoutEffect(() => {
    openDelayRef.current = openDelay;
    closeDelayRef.current = closeDelay;
  });

  const [open, setOpen] = useState(false);
  const openRef = useRef(open);
  const [timer, setTimer] = useState<ReturnType<typeof setTimeout> | null>(null);
  const timerRef = useRef(timer);
  const id = `uf-id-${useId()}`;
  const isOpen = useMemo(() => open, [open]);
  const hoverCardOpenValue = refObject(isOpen);
  const [hoverCardContentIdValue] = useState(`${id}-content`);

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
    }, openDelayRef.current);
    setTimer(timerRef.current);
  }

  function hide() {
    clearTimer();
    timerRef.current = setTimeout(() => {
      openRef.current = false;
      setOpen(openRef.current);
    }, closeDelayRef.current);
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
    <HoverCardOpenKey value={hoverCardOpenValue}>
      <HoverCardContentIdKey value={hoverCardContentIdValue}>
        <div
          role="presentation"
          className={cx("relative inline-block", className)}
          data-hover-card="true"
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
      </HoverCardContentIdKey>
    </HoverCardOpenKey>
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
//# sourceMappingURL=HoverCard.tsx.map
