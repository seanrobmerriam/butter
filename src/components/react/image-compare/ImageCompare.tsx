import { cx } from "../_unframework/cx";
import { capturePointer } from "../slider/track";
import { comparePosition, compareStep } from "./compare";
import { type CSSProperties, type ComponentPropsWithRef, useMemo, useRef, useState } from "react";

export interface ImageCompareProps {
  /** Image shown on the left of the handle */
  before: string;
  /** Image shown on the right of the handle */
  after: string;
  beforeAlt?: string;
  afterAlt?: string;
  /** Initial handle position, 0–100 */
  defaultPosition?: number;
}

export type ImageCompareAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "before" | "after" | "beforeAlt" | "afterAlt" | "defaultPosition" | "children"
>;

export default function ImageCompare({
  before,
  after,
  beforeAlt = "Before",
  afterAlt = "After",
  defaultPosition = 50,
  className,
  style,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  ...attributes
}: ImageCompareProps & ImageCompareAttributes) {
  const [moved, setMoved] = useState<number | null>(null);
  const movedRef = useRef(moved);
  const [dragging, setDragging] = useState(false);
  const draggingRef = useRef(dragging);
  const position = useMemo(
    () => Math.min(100, Math.max(0, moved ?? defaultPosition)),
    [moved, defaultPosition],
  );

  function currentPosition() {
    return Math.min(100, Math.max(0, movedRef.current ?? defaultPosition));
  }

  function onDown(target: EventTarget | null, pointerId: number, clientX: number) {
    draggingRef.current = true;
    setDragging(draggingRef.current);
    capturePointer(target, pointerId);
    movedRef.current = comparePosition(target, clientX);
    setMoved(movedRef.current);
  }

  function onMove(target: EventTarget | null, clientX: number) {
    if (draggingRef.current) {
      movedRef.current = comparePosition(target, clientX);
      setMoved(movedRef.current);
    }
  }

  function onKey(key: string, shift: boolean) {
    const next = compareStep(key, currentPosition(), shift);
    if (next !== null) {
      movedRef.current = next;
      setMoved(movedRef.current);
    }
  }

  return (
    <div
      role="presentation"
      className={cx(
        "group relative w-full select-none overflow-hidden rounded-lg border touch-none",
        className,
      )}
      data-image-compare="true"
      style={{ "--position": `${position}%`, ...style } as CSSProperties}
      onPointerDown={(event) => {
        onDown(event.currentTarget, event.pointerId, event.clientX);
        onPointerDown?.(event);
      }}
      onPointerMove={(event) => {
        onMove(event.currentTarget, event.clientX);
        onPointerMove?.(event);
      }}
      onPointerUp={(event) => {
        draggingRef.current = false;
        setDragging(draggingRef.current);
        onPointerUp?.(event);
      }}
      onPointerCancel={(event) => {
        draggingRef.current = false;
        setDragging(draggingRef.current);
        onPointerCancel?.(event);
      }}
      {...attributes}
    >
      <img src={after} alt={afterAlt} className="block w-full" draggable="false" />
      <img
        src={before}
        alt={beforeAlt}
        draggable="false"
        className="absolute inset-0 size-full object-cover [clip-path:inset(0_calc(100%-var(--position))_0_0)]"
        data-image-compare-before="true"
      />
      <div
        className="absolute inset-y-0 left-[var(--position)] w-px -translate-x-1/2 bg-white/80 shadow-[0_0_8px_rgba(0,0,0,0.3)]"
        aria-hidden="true"
      />
      <button
        type="button"
        role="slider"
        aria-label="Compare images"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        data-image-compare-handle="true"
        className="absolute top-1/2 left-[var(--position)] flex size-8 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border bg-background text-muted-foreground shadow-md transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
        onKeyDown={(event) => {
          if (
            ["ArrowLeft", "ArrowDown", "ArrowRight", "ArrowUp", "Home", "End"].includes(event.key)
          )
            event.preventDefault();
          onKey(event.key, event.shiftKey);
        }}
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
          <path d="m9 8-4 4 4 4M15 8l4 4-4 4" />
        </svg>
      </button>
    </div>
  );
}
//# sourceMappingURL=ImageCompare.tsx.map
