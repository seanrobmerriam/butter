import { cx } from "../_unframework/cx";
import { listen } from "../_unframework/listen";
import { mergeRefs } from "../_unframework/mergeRefs";
import { ownTarget } from "../lib/dom";
import { contentLinks, itemTrigger, leftItem } from "./nav";
import {
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  createContext,
  useEffect,
  useEffectEvent,
  useMemo,
  useRef,
  useState,
} from "react";

export interface NavigationMenuSlots {
  children?: ReactNode;
}

export type NavigationMenuAttributes = Omit<ComponentPropsWithRef<"nav">, "children">;

const scope = "[data-navigation-menu]";
const CLOSE_DELAY = 150;

export const NavigationMenuActiveKey = createContext<{ readonly value: string | null } | undefined>(
  undefined,
);

function itemOf(target: EventTarget | null, self: EventTarget | null): string | null {
  return ownTarget(target, self, "[data-navigation-menu-item]", scope)?.dataset["itemId"] ?? null;
}

export default function NavigationMenu({
  children,
  className,
  style,
  ref,
  ...attributes
}: NavigationMenuSlots & NavigationMenuAttributes) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const activeRef = useRef(active);
  const [timer, setTimer] = useState<ReturnType<typeof setTimeout> | null>(null);
  const timerRef = useRef(timer);
  const current = useMemo(() => active, [active]);
  const navigationMenuActiveValue = refObject(current);

  function cancelClose() {
    clearTimeout(timerRef.current ?? undefined);
    timerRef.current = null;
    setTimer(timerRef.current);
  }

  function scheduleClose() {
    cancelClose();
    timerRef.current = setTimeout(() => {
      activeRef.current = null;
      setActive(activeRef.current);
    }, CLOSE_DELAY);
    setTimer(timerRef.current);
  }

  const [onDocumentClick] = useState(() => (event: MouseEvent) => {
    const target = event.target;
    if (activeRef.current !== null && target instanceof Node && !root.current?.contains(target)) {
      activeRef.current = null;
      setActive(activeRef.current);
    }
  });

  const onMount = useEffectEvent(() => document.addEventListener("click", onDocumentClick));
  useEffect(() => {
    onMount();
  }, []);

  const onUnmount = useEffectEvent(() => {
    document.removeEventListener("click", onDocumentClick);
    cancelClose();
  });
  useEffect(() => () => onUnmount(), []);

  function onClick(event: ReactMouseEvent) {
    const self = event.currentTarget;
    if (!ownTarget(event.target, self, "[data-navigation-menu-trigger]", scope)) return;
    const item = itemOf(event.target, self);
    cancelClose();
    // Hovering or tapping opens the panel before its click arrives, so only a keyboard click (detail 0) closes it.
    activeRef.current = event.detail === 0 && activeRef.current === item ? null : item;
    setActive(activeRef.current);
  }

  function onOver(target: EventTarget | null, self: EventTarget | null) {
    const item = itemOf(target, self);
    cancelClose();
    if (item !== null && itemTrigger(root.current, item)) {
      activeRef.current = item;
      setActive(activeRef.current);
    }
  }

  function onFocusout(next: EventTarget | null) {
    if (leftItem(root.current, activeRef.current, next)) scheduleClose();
  }

  function onKeydown(event: KeyboardEvent) {
    const self = event.currentTarget;
    const item = itemOf(event.target, self);
    if (event.key === "Escape" && activeRef.current !== null) {
      const open = activeRef.current;
      activeRef.current = null;
      setActive(activeRef.current);
      itemTrigger(root.current, open)?.focus();
    } else if (
      event.key === "ArrowDown" &&
      item !== null &&
      ownTarget(event.target, self, "[data-navigation-menu-trigger]", scope)
    ) {
      activeRef.current = item;
      setActive(activeRef.current);
      setTimeout(() => contentLinks(root.current, item)[0]?.focus());
    } else if ((event.key === "ArrowDown" || event.key === "ArrowUp") && item !== null) {
      const links = contentLinks(root.current, item);
      const index = links.findIndex((link) => link === event.target);
      if (index === -1) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      links[(index + step + links.length) % links.length]?.focus();
    }
  }

  const [divListeners] = useState(() => (element: Element | null) => {
    const cleanups = [
      listen(element, "focusin", () => cancelClose()),
      listen(element, "focusout", (event) => onFocusout(event.relatedTarget)),
    ];
    return () => {
      for (const cleanup of cleanups) cleanup();
    };
  });

  const rootRef = useMemo(() => mergeRefs(root, ref), [root, ref]);

  return (
    <NavigationMenuActiveKey value={navigationMenuActiveValue}>
      <nav
        ref={rootRef}
        className={cx("relative z-10 flex max-w-max flex-1 items-center justify-center", className)}
        data-navigation-menu="true"
        style={style}
        {...attributes}
      >
        <div
          role="presentation"
          className="contents"
          onClick={(event) => onClick(event)}
          onMouseOver={(event) => onOver(event.target, event.currentTarget)}
          ref={divListeners}
          onMouseLeave={() => scheduleClose()}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown" || event.key === "ArrowUp") event.preventDefault();
            onKeydown(event);
          }}
        >
          {children}
        </div>
      </nav>
    </NavigationMenuActiveKey>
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
//# sourceMappingURL=NavigationMenu.tsx.map
