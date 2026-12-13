import { mergeRefs } from "../_unframework/mergeRefs";
import {
  activeElement,
  cancelDefault,
  focusFirst,
  inOwnModal,
  isHotkey,
  lockScroll,
  ownPart,
  ownTarget,
  unlockScroll,
} from "../lib/dom";
import {
  type ComponentPropsWithRef,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent,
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

export interface CommandDialogIds {
  content: string;
  title: string;
  description: string;
}

export interface CommandDialogProps {
  /** Cmd/Ctrl + this key toggles the dialog from anywhere in the page; "" turns it off. */
  hotkey?: string;
}

export interface CommandDialogModels {
  open?: boolean;
  onOpenChange?: (value: boolean) => void;
}

export interface CommandDialogSlots {
  children?: ReactNode;
}

export type CommandDialogAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "hotkey" | "open" | "onOpenChange" | "children"
>;

const scope = "[data-command-dialog]";

export const CommandDialogOpenKey = createContext<{ readonly value: boolean } | undefined>(
  undefined,
);

export const CommandDialogIdsKey = createContext<CommandDialogIds | undefined>(undefined);

export default function CommandDialog({
  hotkey = "k",
  open: openProp,
  onOpenChange,
  children,
  className,
  style,
  onClick: onClick_1,
  onKeyDown,
  ref,
  ...attributes
}: CommandDialogProps & CommandDialogModels & CommandDialogSlots & CommandDialogAttributes) {
  const hotkeyRef = useRef(hotkey);
  useLayoutEffect(() => {
    hotkeyRef.current = hotkey;
  });

  const [localOpen, setLocalOpen] = useState<{ value: boolean }>({ value: false });
  const open = openProp === undefined ? localOpen.value : openProp;
  const openRef = useRef(open);

  useLayoutEffect(() => {
    openRef.current = open;
  });

  const root = useRef<HTMLDivElement>(null);
  const [returnFocus, setReturnFocus] = useState<HTMLElement | null>(null);
  const returnFocusRef = useRef(returnFocus);
  const id = `uf-id-${useId()}`;
  const isOpen = useMemo(() => open, [open]);
  const commandDialogOpenValue = refObject(isOpen);
  const [commandDialogIdsValue] = useState({
    content: `${id}-content`,
    title: `${id}-title`,
    description: `${id}-description`,
  });

  const previousOpen = useRef(open);
  const onOpenChange_1 = useEffectEvent((value: typeof open) => {
    if (value) {
      returnFocusRef.current = activeElement();
      setReturnFocus(returnFocusRef.current);
      lockScroll();
      focusFirst(ownPart(root.current, "[data-command-dialog-content]", scope));
    } else {
      unlockScroll();
      returnFocusRef.current?.focus();
      returnFocusRef.current = null;
      setReturnFocus(returnFocusRef.current);
    }
  });
  useEffect(() => {
    const previous = previousOpen.current;
    if (Object.is(previous, open)) return;
    previousOpen.current = open;
    onOpenChange_1(open);
  }, [open]);

  const [onHotkey] = useState(() => (event: KeyboardEvent) => {
    if (!isHotkey(event, hotkeyRef.current)) return;
    cancelDefault(event);
    openRef.current = !openRef.current;
    setLocalOpen({ value: openRef.current });
    onOpenChange?.(openRef.current);
  });

  const onMount = useEffectEvent(() => document.addEventListener("keydown", onHotkey));
  useEffect(() => {
    onMount();
  }, []);

  const onUnmount = useEffectEvent(() => {
    document.removeEventListener("keydown", onHotkey);
    if (openRef.current) unlockScroll();
  });
  useEffect(() => () => onUnmount(), []);

  function onClick(event: MouseEvent) {
    const target = event.target;
    const self = event.currentTarget;
    if (ownTarget(target, self, "[data-command-dialog-trigger]", scope)) {
      openRef.current = true;
      setLocalOpen({ value: openRef.current });
      onOpenChange?.(openRef.current);
    } else if (
      ownTarget(target, self, "[data-command-dialog-close]", scope) ||
      ownTarget(target, self, "[data-command-dialog-overlay]", scope) ||
      ownTarget(target, self, "[data-command-item]:not([data-disabled='true'])", scope)
    ) {
      openRef.current = false;
      setLocalOpen({ value: openRef.current });
      onOpenChange?.(openRef.current);
    }
  }

  function onKeydown(event: ReactKeyboardEvent) {
    if (
      event.key === "Escape" &&
      openRef.current &&
      inOwnModal(event.target, ownPart(root.current, "[data-command-dialog-content]", scope))
    ) {
      openRef.current = false;
      setLocalOpen({ value: openRef.current });
      onOpenChange?.(openRef.current);
    }
  }

  const rootRef = useMemo(() => mergeRefs(root, ref), [root, ref]);

  return (
    <CommandDialogOpenKey value={commandDialogOpenValue}>
      <CommandDialogIdsKey value={commandDialogIdsValue}>
        <div
          ref={rootRef}
          role="presentation"
          data-command-dialog="true"
          data-state={isOpen ? "open" : "closed"}
          onClick={(event) => {
            onClick(event);
            onClick_1?.(event);
          }}
          onKeyDown={(event) => {
            onKeydown(event);
            onKeyDown?.(event);
          }}
          className={className}
          style={style}
          {...attributes}
        >
          {children}
        </div>
      </CommandDialogIdsKey>
    </CommandDialogOpenKey>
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
//# sourceMappingURL=CommandDialog.tsx.map
