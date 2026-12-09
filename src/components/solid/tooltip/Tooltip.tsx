import {
  type ComponentProps,
  type JSX,
  createContext,
  createMemo,
  createSignal,
  createUniqueId,
  onCleanup,
  onMount,
  splitProps,
} from "solid-js";

export interface TooltipSlots {
  children?: JSX.Element;
}

export const TooltipOpenKey = createContext<{ readonly value: boolean }>();

export const TooltipContentIdKey = createContext<string>();

export default function Tooltip(
  props: TooltipSlots &
    Omit<
      ComponentProps<"div">,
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
  const [, others] = splitProps(props, [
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
      }, 0),
    );
  }

  function hide() {
    clearTimer();
    setTimer(
      setTimeout(() => {
        setOpen(false);
      }, 0),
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
    <TooltipOpenKey.Provider
      value={{
        get value() {
          return isOpen();
        },
      }}
    >
      <TooltipContentIdKey.Provider value={`${id}-content`}>
        <div
          role="presentation"
          class={props.class ? `relative inline-block ${props.class}` : "relative inline-block"}
          data-tooltip="true"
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
      </TooltipContentIdKey.Provider>
    </TooltipOpenKey.Provider>
  );
}
//# sourceMappingURL=Tooltip.tsx.map
