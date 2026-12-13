import { capturePointer } from "../slider/track";
import { comparePosition, compareStep } from "./compare";
import {
  type ComponentProps,
  type JSX,
  createMemo,
  createSignal,
  mergeProps,
  splitProps,
} from "solid-js";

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

export default function ImageCompare(
  rawProps: ImageCompareProps &
    Omit<
      ComponentProps<"div">,
      | "before"
      | "after"
      | "beforeAlt"
      | "afterAlt"
      | "defaultPosition"
      | "style"
      | "onPointerDown"
      | "onPointerMove"
      | "onPointerUp"
      | "onPointerCancel"
    > & {
      style?: JSX.CSSProperties;
      onPointerDown?: Extract<ComponentProps<"div">["onPointerDown"], (event: never) => void>;
      onPointerMove?: Extract<ComponentProps<"div">["onPointerMove"], (event: never) => void>;
      onPointerUp?: Extract<ComponentProps<"div">["onPointerUp"], (event: never) => void>;
      onPointerCancel?: Extract<ComponentProps<"div">["onPointerCancel"], (event: never) => void>;
    },
) {
  const props = mergeProps(
    {
      beforeAlt: "Before",
      afterAlt: "After",
      defaultPosition: 50,
    } satisfies Partial<ImageCompareProps>,
    rawProps,
  );
  const [, others] = splitProps(props, [
    "before",
    "after",
    "beforeAlt",
    "afterAlt",
    "defaultPosition",
    "class",
    "style",
    "onPointerDown",
    "onPointerMove",
    "onPointerUp",
    "onPointerCancel",
  ]);

  const [moved, setMoved] = createSignal<number | null>(null);
  const [dragging, setDragging] = createSignal(false);
  const position = createMemo(() => Math.min(100, Math.max(0, moved() ?? props.defaultPosition)));

  function onDown(target: EventTarget | null, pointerId: number, clientX: number) {
    setDragging(true);
    capturePointer(target, pointerId);
    setMoved(comparePosition(target, clientX));
  }

  function onMove(target: EventTarget | null, clientX: number) {
    if (dragging()) setMoved(comparePosition(target, clientX));
  }

  function onKey(key: string, shift: boolean) {
    const next = compareStep(key, position(), shift);
    if (next !== null) setMoved(next);
  }

  return (
    <div
      role="presentation"
      class={
        props.class
          ? `group relative w-full select-none overflow-hidden rounded-lg border touch-none ${props.class}`
          : "group relative w-full select-none overflow-hidden rounded-lg border touch-none"
      }
      data-image-compare="true"
      style={{ ...{ "--position": `${position()}%` }, ...props.style }}
      onPointerDown={(event) => {
        onDown(event.currentTarget, event.pointerId, event.clientX);
        props.onPointerDown?.(event);
      }}
      onPointerMove={(event) => {
        onMove(event.currentTarget, event.clientX);
        props.onPointerMove?.(event);
      }}
      onPointerUp={(event) => {
        setDragging(false);
        props.onPointerUp?.(event);
      }}
      onPointerCancel={(event) => {
        setDragging(false);
        props.onPointerCancel?.(event);
      }}
      {...others}
    >
      <img src={props.after} alt={props.afterAlt} class="block w-full" draggable="false" />
      <img
        src={props.before}
        alt={props.beforeAlt}
        draggable="false"
        class="absolute inset-0 size-full object-cover [clip-path:inset(0_calc(100%-var(--position))_0_0)]"
        data-image-compare-before="true"
      />
      <div
        class="absolute inset-y-0 left-[var(--position)] w-px -translate-x-1/2 bg-white/80 shadow-[0_0_8px_rgba(0,0,0,0.3)]"
        aria-hidden="true"
      />
      <button
        type="button"
        role="slider"
        aria-label="Compare images"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={Math.round(position())}
        data-image-compare-handle="true"
        class="absolute top-1/2 left-[var(--position)] flex size-8 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border bg-background text-muted-foreground shadow-md transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
        onKeyDown={(event) => {
          if (
            ["ArrowLeft", "ArrowDown", "ArrowRight", "ArrowUp", "Home", "End"].includes(event.key)
          )
            event.preventDefault();
          onKey(event.key, event.shiftKey);
        }}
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
          <path d="m9 8-4 4 4 4M15 8l4 4-4 4" />
        </svg>
      </button>
    </div>
  );
}
//# sourceMappingURL=ImageCompare.tsx.map
