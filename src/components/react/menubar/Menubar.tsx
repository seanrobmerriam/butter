import { cx } from "../_unframework/cx";
import { listen } from "../_unframework/listen";
import { mergeRefs } from "../_unframework/mergeRefs";
import { ownTarget } from "../lib/dom";
import { closesMenu, focusFirstItem, inSubmenu } from "../lib/menu";
import { adjacentMenu, menuContent, menuTrigger, stepMegaItem, within } from "./menubar-nav";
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

export interface MenubarSlots {
  children?: ReactNode;
}

export type MenubarAttributes = Omit<ComponentPropsWithRef<"div">, "children">;

const scope = "[data-menubar]";

export const MenubarActiveKey = createContext<{ readonly value: string | null } | undefined>(
  undefined,
);

export default function Menubar({
  children,
  className,
  style,
  onClick: onClick_1,
  onMouseOver,
  onKeyDown,
  ref,
  ...attributes
}: MenubarSlots & MenubarAttributes) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<string | null>(null);
  const activeRef = useRef(active);
  const current = useMemo(() => active, [active]);
  const menubarActiveValue = refObject(current);

  const previousActive = useRef(active);
  const onActiveChange = useEffectEvent((menu: typeof active) => {
    if (menu !== null) focusFirstItem(menuContent(root.current, menu));
  });
  useEffect(() => {
    const previous = previousActive.current;
    if (Object.is(previous, active)) return;
    previousActive.current = active;
    onActiveChange(active);
  }, [active]);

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

  const onUnmount = useEffectEvent(() => document.removeEventListener("click", onDocumentClick));
  useEffect(() => () => onUnmount(), []);

  function onClick(event: ReactMouseEvent) {
    const trigger = ownTarget(event.target, event.currentTarget, "[data-menubar-trigger]", scope);
    const menu = trigger?.dataset["menuId"];
    if (menu !== undefined) {
      activeRef.current = activeRef.current === menu ? null : menu;
      setActive(activeRef.current);
    } else if (closesMenu(event.target, root.current)) {
      activeRef.current = null;
      setActive(activeRef.current);
    }
  }

  function follow(target: EventTarget | null, self: EventTarget | null) {
    const menu = ownTarget(target, self, "[data-menubar-trigger]", scope)?.dataset["menuId"];
    if (activeRef.current !== null && menu !== undefined && menu !== activeRef.current) {
      activeRef.current = menu;
      setActive(activeRef.current);
    }
  }

  function onKeydown(event: KeyboardEvent) {
    const target = event.target;
    if (event.key === "Escape" && activeRef.current !== null && !inSubmenu(target, root.current)) {
      const menu = activeRef.current;
      activeRef.current = null;
      setActive(activeRef.current);
      menuTrigger(root.current, menu)?.focus();
      return;
    }
    if (event.key === "Tab") {
      activeRef.current = null;
      setActive(activeRef.current);
      return;
    }
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== "ArrowDown")
      return;
    // Submenus handle their own arrows.
    if (inSubmenu(target, root.current) || within(target, "[data-menu-sub-trigger]")) return;
    const trigger = ownTarget(target, event.currentTarget, "[data-menubar-trigger]", scope);
    if (event.key === "ArrowDown") {
      const menu = trigger?.dataset["menuId"];
      if (menu !== undefined) {
        activeRef.current = menu;
        setActive(activeRef.current);
      }
      return;
    }
    if (within(target, "[data-menu-mega-item]")) {
      stepMegaItem(target, event.key === "ArrowRight" ? 1 : -1);
      return;
    }
    const from = trigger?.dataset["menuId"] ?? activeRef.current;
    if (from === null || from === undefined) return;
    const next = adjacentMenu(root.current, from, event.key === "ArrowRight" ? 1 : -1);
    if (next === null) return;
    if (trigger && activeRef.current === null) menuTrigger(root.current, next)?.focus();
    else {
      activeRef.current = next;
      setActive(activeRef.current);
    }
  }

  const [rootListeners] = useState(() => (element: HTMLDivElement | null) => {
    root.current = element;
    const stop = listen(element, "focusin", (event) => follow(event.target, event.currentTarget));
    return () => {
      root.current = null;
      stop();
    };
  });

  const rootRef = useMemo(() => mergeRefs(rootListeners, ref), [rootListeners, ref]);

  return (
    <MenubarActiveKey value={menubarActiveValue}>
      <div
        ref={rootRef}
        role="menubar"
        tabIndex={-1}
        className={cx("flex h-9 items-center gap-1 rounded-md border bg-background p-1", className)}
        data-menubar="true"
        onClick={(event) => {
          onClick(event);
          onClick_1?.(event);
        }}
        onMouseOver={(event) => {
          follow(event.target, event.currentTarget);
          onMouseOver?.(event);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight" || event.key === "ArrowDown")
            event.preventDefault();
          onKeydown(event);
          onKeyDown?.(event);
        }}
        style={style}
        {...attributes}
      >
        {children}
      </div>
    </MenubarActiveKey>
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
//# sourceMappingURL=Menubar.tsx.map
