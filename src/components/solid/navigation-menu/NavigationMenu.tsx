import { ownTarget } from "../lib/dom";
import { contentLinks, itemTrigger, leftItem } from "./nav";
import {
  type ComponentProps,
  type JSX,
  createContext,
  createMemo,
  createSignal,
  onCleanup,
  onMount,
  splitProps,
} from "solid-js";

export interface NavigationMenuSlots {
  children?: JSX.Element;
}

export const NavigationMenuActiveKey = createContext<{ readonly value: string | null }>();

const scope = "[data-navigation-menu]";
const CLOSE_DELAY = 150;

function itemOf(target: EventTarget | null, self: EventTarget | null): string | null {
  return ownTarget(target, self, "[data-navigation-menu-item]", scope)?.dataset["itemId"] ?? null;
}

export default function NavigationMenu(
  props: NavigationMenuSlots &
    Omit<ComponentProps<"nav">, "children" | "style"> & { style?: JSX.CSSProperties },
) {
  const [, others] = splitProps(props, ["children", "class"]);

  let root: HTMLElement | null = null;
  const [active, setActive] = createSignal<string | null>(null);
  const [timer, setTimer] = createSignal<ReturnType<typeof setTimeout> | null>(null);
  const current = createMemo(() => active());

  function cancelClose() {
    clearTimeout(timer() ?? undefined);
    setTimer(null);
  }

  function scheduleClose() {
    cancelClose();
    setTimer(
      setTimeout(() => {
        setActive(null);
      }, CLOSE_DELAY),
    );
  }

  function onDocumentClick(event: MouseEvent) {
    const target = event.target;
    if (active() !== null && target instanceof Node && !root?.contains(target)) setActive(null);
  }

  onMount(() => document.addEventListener("click", onDocumentClick));

  onMount(() =>
    onCleanup(() => {
      document.removeEventListener("click", onDocumentClick);
      cancelClose();
    }),
  );

  function onClick(event: MouseEvent) {
    const self = event.currentTarget;
    if (!ownTarget(event.target, self, "[data-navigation-menu-trigger]", scope)) return;
    const item = itemOf(event.target, self);
    cancelClose();
    // Hovering or tapping opens the panel before its click arrives, so only a keyboard click (detail 0) closes it.
    setActive(event.detail === 0 && active() === item ? null : item);
  }

  function onOver(target: EventTarget | null, self: EventTarget | null) {
    const item = itemOf(target, self);
    cancelClose();
    if (item !== null && itemTrigger(root, item)) setActive(item);
  }

  function onFocusout(next: EventTarget | null) {
    if (leftItem(root, active(), next)) scheduleClose();
  }

  function onKeydown(event: KeyboardEvent) {
    const self = event.currentTarget;
    const item = itemOf(event.target, self);
    if (event.key === "Escape" && active() !== null) {
      const open = active()!;
      setActive(null);
      itemTrigger(root, open)?.focus();
    } else if (
      event.key === "ArrowDown" &&
      item !== null &&
      ownTarget(event.target, self, "[data-navigation-menu-trigger]", scope)
    ) {
      setActive(item);
      setTimeout(() => contentLinks(root, item)[0]?.focus());
    } else if ((event.key === "ArrowDown" || event.key === "ArrowUp") && item !== null) {
      const links = contentLinks(root, item);
      const index = links.findIndex((link) => link === event.target);
      if (index === -1) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      links[(index + step + links.length) % links.length]?.focus();
    }
  }

  return (
    <NavigationMenuActiveKey.Provider
      value={{
        get value() {
          return current();
        },
      }}
    >
      <nav
        ref={(element) => {
          root = element;
          onCleanup(() => {
            root = null;
          });
        }}
        class={
          props.class
            ? `relative z-10 flex max-w-max flex-1 items-center justify-center ${props.class}`
            : "relative z-10 flex max-w-max flex-1 items-center justify-center"
        }
        data-navigation-menu="true"
        {...others}
      >
        <div
          role="presentation"
          class="contents"
          onClick={(event) => onClick(event)}
          onMouseOver={(event) => onOver(event.target, event.currentTarget)}
          onFocusIn={() => cancelClose()}
          onMouseLeave={() => scheduleClose()}
          onFocusOut={(event) => onFocusout(event.relatedTarget)}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") event.preventDefault();
            onKeydown(event);
          }}
        >
          {props.children}
        </div>
      </nav>
    </NavigationMenuActiveKey.Provider>
  );
}
//# sourceMappingURL=NavigationMenu.tsx.map
