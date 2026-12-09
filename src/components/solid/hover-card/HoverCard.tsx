import {
  type ComponentProps,
  type JSX,
  createContext,
  createMemo,
  createSignal,
  createUniqueId,
  mergeProps,
  onCleanup,
  onMount,
  splitProps,
} from "solid-js";

export interface HoverCardProps {
  /** Milliseconds the pointer or focus rests on the trigger before the card opens. */
  openDelay?: number;
  /** Milliseconds after the pointer or focus leaves before the card closes. */
  closeDelay?: number;
}

export interface HoverCardSlots {
  children?: JSX.Element;
}

export const HoverCardOpenKey = createContext<{ readonly value: boolean }>();

export const HoverCardContentIdKey = createContext<string>();

export default function HoverCard(
  rawProps: HoverCardProps &
    HoverCardSlots &
    Omit<
      ComponentProps<"div">,
      | "openDelay"
      | "closeDelay"
      | "children"
      | "style"
      | "onMouseEnter"
      | "onMouseLeave"
      | "onFocusIn"
      | "onFocusOut"
      | "onKeyDown"
    > & {
      style?: JSX.CSSProperties;
      onMouseEnter?: Extract<ComponentProps<"div">["onMouseEnter"], (event: never) => void>;
      onMouseLeave?: Extract<ComponentProps<"div">["onMouseLeave"], (event: never) => void>;
      onFocusIn?: Extract<ComponentProps<"div">["onFocusIn"], (event: never) => void>;
      onFocusOut?: Extract<ComponentProps<"div">["onFocusOut"], (event: never) => void>;
      onKeyDown?: Extract<ComponentProps<"div">["onKeyDown"], (event: never) => void>;
    },
) {
  const props = mergeProps(
    { openDelay: 200, closeDelay: 300 } satisfies Partial<HoverCardProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "openDelay",
    "closeDelay",
    "children",
    "class",
    "onMouseEnter",
    "onMouseLeave",
    "onFocusIn",
    "onFocusOut",
    "onKeyDown",
  ]);

  const [open, setOpen] = createSignal(false);
  const [timer, setTimer] = createSignal<ReturnType<typeof setTimeout> | null>(null);
  const id = `uf-id-${createUniqueId()}`;
  const isOpen = createMemo(() => open());

  function clearTimer() {
    if (timer() !== null) clearTimeout(timer());
    setTimer(null);
  }

  function show() {
    clearTimer();
    setTimer(
      setTimeout(() => {
        setOpen(true);
      }, props.openDelay),
    );
  }

  function hide() {
    clearTimer();
    setTimer(
      setTimeout(() => {
        setOpen(false);
      }, props.closeDelay),
    );
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      clearTimer();
      setOpen(false);
    }
  }

  onMount(() => onCleanup(() => clearTimer()));

  return (
    <HoverCardOpenKey.Provider
      value={{
        get value() {
          return isOpen();
        },
      }}
    >
      <HoverCardContentIdKey.Provider value={`${id}-content`}>
        <div
          role="presentation"
          class={props.class ? `relative inline-block ${props.class}` : "relative inline-block"}
          data-hover-card="true"
          data-state={isOpen() ? "open" : "closed"}
          onMouseEnter={(event) => {
            show();
            props.onMouseEnter?.(event);
          }}
          onMouseLeave={(event) => {
            hide();
            props.onMouseLeave?.(event);
          }}
          onFocusIn={(event) => {
            show();
            props.onFocusIn?.(event);
          }}
          onFocusOut={(event) => {
            hide();
            props.onFocusOut?.(event);
          }}
          onKeyDown={(event) => {
            onKeydown(event);
            props.onKeyDown?.(event);
          }}
          {...others}
        >
          {props.children}
        </div>
      </HoverCardContentIdKey.Provider>
    </HoverCardOpenKey.Provider>
  );
}
//# sourceMappingURL=HoverCard.tsx.map
