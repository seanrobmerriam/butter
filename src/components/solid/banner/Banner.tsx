import { cx } from "../_unframework/cx";
import { isDismissed, rememberDismissed } from "./dismissal";
import {
  type ComponentProps,
  type JSX,
  Show,
  children,
  createMemo,
  createSignal,
  mergeProps,
  onMount,
  splitProps,
} from "solid-js";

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
  children?: JSX.Element;
  actions?: JSX.Element;
}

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

export default function Banner(
  rawProps: BannerProps &
    BannerEvents &
    BannerSlots &
    Omit<
      ComponentProps<"div">,
      | "storageKey"
      | "dismissible"
      | "variant"
      | "position"
      | "floating"
      | "align"
      | "children"
      | "actions"
      | "style"
    > & { style?: JSX.CSSProperties },
) {
  const props = mergeProps(
    {
      dismissible: false,
      variant: "default",
      position: "static",
      floating: false,
      align: "stretch",
    } satisfies Partial<BannerProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "storageKey",
    "dismissible",
    "variant",
    "position",
    "floating",
    "align",
    "onDismiss",
    "children",
    "actions",
    "class",
  ]);

  const actions = children(() => props.actions);
  const [dismissed, setDismissed] = createSignal(false);

  onMount(() => {
    if (props.storageKey && isDismissed(props.storageKey)) setDismissed(true);
  });

  function dismiss() {
    setDismissed(true);
    if (props.storageKey) rememberDismissed(props.storageKey);
    props.onDismiss?.();
  }

  const edge = createMemo(() =>
    props.floating && props.position === "static" ? "bottom" : props.position,
  );

  return (
    <div
      class={cx(
        "flex w-full flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2.5 text-sm",
        variantClasses[props.variant],
        props.floating
          ? [
              "fixed z-50 rounded-lg shadow-lg",
              edge() === "top" ? "top-4" : "bottom-4",
              floatingAlign[props.align],
            ]
          : edge() === "top"
            ? "fixed inset-x-0 top-0 z-50"
            : edge() === "bottom"
              ? "fixed inset-x-0 bottom-0 z-50"
              : null,
        dismissed() ? "hidden" : null,
        props.class,
      )}
      data-banner="true"
      data-banner-key={props.storageKey}
      {...others}
    >
      <div
        class={cx(
          "flex flex-1 flex-wrap items-center gap-x-3 gap-y-1",
          props.floating && props.align !== "stretch" ? "justify-start" : "justify-center",
        )}
      >
        {props.children}
      </div>
      <Show when={actions()}>
        <div
          class={cx(
            "flex shrink-0 items-center gap-2",
            props.floating && (props.align === "start" || props.align === "end")
              ? "basis-full"
              : null,
          )}
        >
          {actions()}
        </div>
      </Show>
      <Show when={props.dismissible}>
        <button
          type="button"
          class="shrink-0 rounded-md p-1 opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
          data-banner-dismiss="true"
          aria-label="Dismiss banner"
          onClick={() => dismiss()}
        >
          <svg
            class="size-4"
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </Show>
    </div>
  );
}
//# sourceMappingURL=Banner.tsx.map
