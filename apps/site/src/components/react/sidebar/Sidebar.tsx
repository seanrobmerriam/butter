import { cx } from "../_unframework/cx";
import { SIDEBAR_TOGGLE, isMobileViewport, readSidebarState, writeSidebarState } from "./toggle";
import {
  type ComponentPropsWithoutRef,
  type ReactNode,
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import "./Sidebar.uf.tsx.css";

export interface SidebarProps {
  side?: "left" | "right";
  /**
   * true: collapses off-canvas (width 0). "icon": collapses to a 3rem icon
   * rail on desktop (labels hidden). false: cannot collapse.
   */
  collapsible?: boolean | "icon";
  /** Open at first, when `v-model:open` isn't bound. */
  defaultOpen?: boolean;
  /**
   * localStorage key. When set, the open/collapsed state survives page
   * loads (desktop only; mobile always starts closed).
   */
  persist?: string;
}

export interface SidebarModels {
  open?: boolean;
  onOpenChange?: (value: boolean | undefined) => void;
}

export interface SidebarSlots {
  children?: ReactNode;
}

export type SidebarAttributes = Omit<
  ComponentPropsWithoutRef<"aside">,
  "side" | "collapsible" | "defaultOpen" | "persist" | "open" | "onOpenChange" | "children"
>;

export default function Sidebar({
  side = "left",
  collapsible = true,
  defaultOpen = true,
  persist,
  open: openProp,
  onOpenChange,
  children,
  className,
  style,
  ...attributes
}: SidebarProps & SidebarModels & SidebarSlots & SidebarAttributes) {
  const defaultOpenRef = useRef(defaultOpen);
  useLayoutEffect(() => {
    defaultOpenRef.current = defaultOpen;
  });

  const [localOpen, setLocalOpen] = useState<{ value: boolean | undefined }>({ value: undefined });
  const open = openProp === undefined ? localOpen.value : openProp;
  const openRef = useRef(open);

  useLayoutEffect(() => {
    openRef.current = open;
  });

  const panel = useRef<HTMLElement>(null);
  const [mobile, setMobile] = useState(false);
  const mobileRef = useRef(mobile);
  const isOpen = useMemo(() => open ?? defaultOpen, [open, defaultOpen]);

  function currentIsOpen() {
    return openRef.current ?? defaultOpenRef.current;
  }

  const [toggle] = useState(() => () => {
    openRef.current = !currentIsOpen();
    setLocalOpen({ value: openRef.current });
    onOpenChange?.(openRef.current);
  });

  const [onResize] = useState(() => () => {
    const next = isMobileViewport();
    // On mobile, the sidebar starts closed
    if (next && !mobileRef.current && currentIsOpen()) {
      openRef.current = false;
      setLocalOpen({ value: openRef.current });
      onOpenChange?.(openRef.current);
    }
    mobileRef.current = next;
    setMobile(mobileRef.current);
  });

  const onMount = useEffectEvent(() => {
    onResize();
    // Restore persisted state (desktop only; mobile always starts closed)
    const stored = persist && !mobileRef.current ? readSidebarState(persist) : null;
    if (stored !== null) {
      openRef.current = stored;
      setLocalOpen({ value: openRef.current });
      onOpenChange?.(openRef.current);
    }
    window.addEventListener("resize", onResize);
    panel.current?.addEventListener(SIDEBAR_TOGGLE, toggle);
  });
  useEffect(() => {
    onMount();
  }, []);

  const previousIsOpen = useRef(isOpen);
  const onIsOpenChange = useEffectEvent((value: typeof isOpen) => {
    if (persist && !mobileRef.current) writeSidebarState(persist, value);
  });
  useEffect(() => {
    const previous = previousIsOpen.current;
    if (Object.is(previous, isOpen)) return;
    previousIsOpen.current = isOpen;
    onIsOpenChange(isOpen);
  }, [isOpen]);

  const onUnmount = useEffectEvent(() => window.removeEventListener("resize", onResize));
  useEffect(() => () => onUnmount(), []);

  return (
    <>
      {mobile && isOpen ? (
        <div
          className="fixed inset-0 z-40 bg-black/50"
          aria-hidden="true"
          data-sidebar-backdrop="true"
          onClick={() => {
            openRef.current = false;
            setLocalOpen({ value: openRef.current });
            onOpenChange?.(openRef.current);
          }}
          data-uf-4b96b208=""
        />
      ) : null}
      <aside
        ref={panel}
        className={cx(
          "sidebar flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground border-sidebar-border",
          side === "left" ? "border-r" : "border-l",
          className,
        )}
        data-sidebar="true"
        data-side={side}
        data-state={isOpen ? "open" : "closed"}
        data-collapsible={collapsible === "icon" ? "icon" : collapsible ? "true" : "false"}
        data-mobile={mobile ? "true" : "false"}
        style={style}
        data-uf-4b96b208=""
        {...restAttributes(attributes)}
      >
        {children}
      </aside>
    </>
  );
}

/** What the consumer passes, but the scope attributes of its styled parents, which the root keeps. */
function restAttributes<T extends object>(props: T): T {
  const rest = { ...props };
  for (const key of Object.keys(rest)) {
    if (key.startsWith("data-uf-")) Reflect.deleteProperty(rest, key);
  }
  return rest;
}
//# sourceMappingURL=Sidebar.tsx.map
