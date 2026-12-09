import { cx } from "../_unframework/cx";
import { isDismissed, rememberDismissed } from "./dismissal";
import {
  type ComponentPropsWithRef,
  type ReactNode,
  useEffect,
  useEffectEvent,
  useMemo,
  useRef,
  useState,
} from "react";

export type BannerVariant = "default" | "muted" | "dark" | "outline";

export type BannerPosition = "static" | "top" | "bottom";

export type BannerAlign = "stretch" | "start" | "center" | "end";

export interface BannerProps {
  /**
   * Unique key. When set, dismissing the banner is remembered in
   * localStorage so it stays hidden on future page loads.
   */
  storageKey?: string;
  dismissible?: boolean;
  /**
   * "dark" inverts the theme tokens (near-black in light mode);
   * "outline" is a clean bordered card on the page background.
   */
  variant?: BannerVariant;
  /**
   * "static" renders in flow where placed; "top"/"bottom" pin the banner
   * to the viewport edge.
   */
  position?: BannerPosition;
  /** Detach from the edge: margins, rounded corners, and a shadow. */
  floating?: boolean;
  /**
   * Floating only. "stretch" spans the viewport width (minus margins);
   * "start"/"center"/"end" shrink the banner to its content and place it.
   */
  align?: BannerAlign;
}

export interface BannerEvents {
  onDismiss?: () => void;
}

export interface BannerSlots {
  children?: ReactNode;
  actions?: ReactNode;
}

export type BannerAttributes = Omit<
  ComponentPropsWithRef<"div">,
  | "storageKey"
  | "dismissible"
  | "variant"
  | "position"
  | "floating"
  | "align"
  | "onDismiss"
  | "children"
  | "actions"
>;

const variantClasses: Record<BannerVariant, string> = {
  default: "bg-primary text-primary-foreground",
  muted: "bg-muted text-foreground",
  dark: "bg-foreground text-background",
  outline: "border bg-background text-foreground",
};
const floatingAlign: Record<BannerAlign, string> = {
  // w-auto: the width must come from inset-x-4, not the base w-full
  stretch: "inset-x-4 w-auto",
  start: "left-4 w-max max-w-[calc(100vw-2rem)]",
  center: "left-1/2 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2",
  end: "right-4 w-max max-w-[calc(100vw-2rem)]",
};

export default function Banner({
  storageKey,
  dismissible = false,
  variant = "default",
  position = "static",
  floating = false,
  align = "stretch",
  onDismiss,
  children,
  actions,
  className,
  style,
  ...attributes
}: BannerProps & BannerEvents & BannerSlots & BannerAttributes) {
  const [dismissed, setDismissed] = useState(false);
  const dismissedRef = useRef(dismissed);

  const onMount = useEffectEvent(() => {
    if (storageKey && isDismissed(storageKey)) {
      dismissedRef.current = true;
      setDismissed(dismissedRef.current);
    }
  });
  useEffect(() => {
    onMount();
  }, []);

  function dismiss() {
    dismissedRef.current = true;
    setDismissed(dismissedRef.current);
    if (storageKey) rememberDismissed(storageKey);
    onDismiss?.();
  }

  const edge = useMemo(
    () => (floating && position === "static" ? "bottom" : position),
    [floating, position],
  );

  return (
    <div
      className={cx(
        "flex w-full flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2.5 text-sm",
        variantClasses[variant],
        floating
          ? [
              "fixed z-50 rounded-lg shadow-lg",
              edge === "top" ? "top-4" : "bottom-4",
              floatingAlign[align],
            ]
          : edge === "top"
            ? "fixed inset-x-0 top-0 z-50"
            : edge === "bottom"
              ? "fixed inset-x-0 bottom-0 z-50"
              : null,
        dismissed ? "hidden" : null,
        className,
      )}
      data-banner="true"
      data-banner-key={storageKey}
      style={style}
      {...attributes}
    >
      <div
        className={cx(
          "flex flex-1 flex-wrap items-center gap-x-3 gap-y-1",
          floating && align !== "stretch" ? "justify-start" : "justify-center",
        )}
      >
        {children}
      </div>
      {actions != null ? (
        <div
          className={cx(
            "flex shrink-0 items-center gap-2",
            floating && (align === "start" || align === "end") ? "basis-full" : null,
          )}
        >
          {actions}
        </div>
      ) : null}
      {dismissible ? (
        <button
          type="button"
          className="shrink-0 rounded-md p-1 opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
          data-banner-dismiss="true"
          aria-label="Dismiss banner"
          onClick={() => dismiss()}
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
      ) : null}
    </div>
  );
}
//# sourceMappingURL=Banner.tsx.map
