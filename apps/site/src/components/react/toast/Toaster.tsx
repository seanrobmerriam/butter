import { cx } from "../_unframework/cx";
import { TOAST_EVENT, type ToastOptions, installToastGlobal, toastDetail } from "./toast";
import {
  type ComponentPropsWithRef,
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

export type ToasterPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export interface ToasterProps {
  position?: ToasterPosition;
  /** Maximum number of toasts shown at once; the oldest is dismissed when exceeded. */
  max?: number;
}

interface LiveToast {
  id: string;
  options: ToastOptions;
  /** When its current countdown started, and how long it had left then. */
  startedAt: number;
  remaining: number;
}

export type ToasterAttributes = Omit<ComponentPropsWithRef<"div">, "position" | "max" | "children">;

const positionStyles: Record<ToasterPosition, string> = {
  "top-left": "top-4 left-4",
  "top-center": "top-4 left-1/2 -translate-x-1/2",
  "top-right": "top-4 right-4",
  "bottom-left": "bottom-4 left-4",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
  "bottom-right": "bottom-4 right-4",
};

export default function Toaster({
  position = "bottom-right",
  max = 5,
  className,
  style,
  ...attributes
}: ToasterProps & ToasterAttributes) {
  const maxRef = useRef(max);
  useLayoutEffect(() => {
    maxRef.current = max;
  });

  const [toasts, setToasts] = useState<LiveToast[]>([]);
  const toastsRef = useRef(toasts);
  const [timers, setTimers] = useState<{ id: string; handle: ReturnType<typeof setTimeout> }[]>([]);
  const timersRef = useRef(timers);

  function clearTimer(id: string) {
    timersRef.current
      .filter((timer) => timer.id === id)
      .forEach((timer) => clearTimeout(timer.handle));
    timersRef.current = timersRef.current.filter((timer) => timer.id !== id);
    setTimers(timersRef.current);
  }

  function dismiss(id: string) {
    clearTimer(id);
    toastsRef.current = toastsRef.current.filter((item) => item.id !== id);
    setToasts(toastsRef.current);
  }

  function startTimer(id: string, duration: number) {
    clearTimer(id);
    if (duration <= 0) return;
    timersRef.current = [
      ...timersRef.current,
      { id, handle: setTimeout(() => dismiss(id), duration) },
    ];
    setTimers(timersRef.current);
    toastsRef.current = toastsRef.current.map((item) =>
      item.id === id ? { ...item, startedAt: Date.now(), remaining: duration } : item,
    );
    setToasts(toastsRef.current);
  }

  function show(id: string, options: ToastOptions) {
    const duration = options.duration ?? 4000;
    const exists = toastsRef.current.some((item) => item.id === id);
    if (exists) {
      toastsRef.current = toastsRef.current.map((item) =>
        item.id === id ? { ...item, options } : item,
      );
      setToasts(toastsRef.current);
    } else {
      const kept = toastsRef.current.slice(
        Math.max(0, toastsRef.current.length - maxRef.current + 1),
      );
      const keptIds = kept.map((item) => item.id);
      const evicted = timersRef.current.filter((timer) => !keptIds.includes(timer.id));
      evicted.forEach((timer) => clearTimeout(timer.handle));
      timersRef.current = timersRef.current.filter((timer) => keptIds.includes(timer.id));
      setTimers(timersRef.current);
      toastsRef.current = [...kept, { id, options, startedAt: Date.now(), remaining: duration }];
      setToasts(toastsRef.current);
    }
    startTimer(id, duration);
  }

  function pause(id: string) {
    const item = toastsRef.current.find((other) => other.id === id);
    if (!item || item.remaining <= 0) return;
    clearTimer(id);
    toastsRef.current = toastsRef.current.map((other) =>
      other.id === id
        ? { ...other, remaining: other.remaining - (Date.now() - other.startedAt) }
        : other,
    );
    setToasts(toastsRef.current);
  }

  function resume(id: string) {
    const item = toastsRef.current.find((other) => other.id === id);
    if (item && item.remaining > 0) startTimer(id, item.remaining);
  }

  function runAction(id: string) {
    toastsRef.current.find((item) => item.id === id)?.options.action?.onClick();
    dismiss(id);
  }

  const [onToast] = useState(() => (event: Event) => {
    const detail = toastDetail(event);
    if (detail?.kind === "show") show(detail.id, detail.options);
    else if (detail?.kind === "dismiss") dismiss(detail.id);
  });

  const onMount = useEffectEvent(() => {
    installToastGlobal();
    window.addEventListener(TOAST_EVENT, onToast);
  });
  useEffect(() => {
    onMount();
  }, []);

  const onUnmount = useEffectEvent(() => {
    window.removeEventListener(TOAST_EVENT, onToast);
    timersRef.current.forEach((timer) => clearTimeout(timer.handle));
  });
  useEffect(() => () => onUnmount(), []);

  return (
    <div
      className={cx(
        "fixed z-50 flex flex-col gap-2 w-full max-w-sm pointer-events-none",
        positionStyles[position],
        className,
      )}
      data-toaster="true"
      data-position={position}
      style={style}
      {...attributes}
    >
      {toasts.map((item) => (
        <div
          key={item.id}
          role="alert"
          className="group pointer-events-auto relative flex w-full items-start gap-3 overflow-hidden rounded-lg border bg-background p-4 shadow-lg transition-all duration-200 starting:opacity-0"
          data-toast="true"
          data-type={item.options.type ?? "default"}
          onMouseEnter={() => pause(item.id)}
          onMouseLeave={() => resume(item.id)}
        >
          {item.options.type === "loading" ? (
            <svg
              className="size-5 shrink-0 animate-spin text-muted-foreground"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
          ) : null}
          {item.options.type === "success" ? (
            <svg
              className="size-5 text-success shrink-0"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          ) : null}
          {item.options.type === "destructive" ? (
            <svg
              className="size-5 text-destructive shrink-0"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" x2="12" y1="8" y2="12" />
              <line x1="12" x2="12.01" y1="16" y2="16" />
            </svg>
          ) : null}
          {item.options.type === "warning" ? (
            <svg
              className="size-5 text-warning shrink-0"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
              <path d="M12 9v4" />
              <path d="M12 17h.01" />
            </svg>
          ) : null}
          {item.options.type === "info" ? (
            <svg
              className="size-5 text-info shrink-0"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4" />
              <path d="M12 8h.01" />
            </svg>
          ) : null}
          <div className="flex-1 space-y-1">
            {item.options.title ? (
              <p className="text-sm font-semibold">{item.options.title}</p>
            ) : null}
            {item.options.description ? (
              <p className="text-sm text-muted-foreground">{item.options.description}</p>
            ) : null}
            {item.options.action ? (
              <button
                type="button"
                className="mt-2 text-sm font-medium underline underline-offset-4 hover:no-underline"
                onClick={() => runAction(item.id)}
              >
                {item.options.action.label}
              </button>
            ) : null}
          </div>
          <button
            type="button"
            className="absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none group-hover:opacity-100 hover:opacity-100"
            aria-label="Dismiss notification"
            onClick={() => dismiss(item.id)}
          >
            <svg
              className="size-4"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  );
}
//# sourceMappingURL=Toaster.tsx.map
