import { capturePointer } from "../slider/track";
import { comparePosition, compareStep } from "./compare";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  component$,
  sync$,
  useComputed$,
  useSignal,
} from "@qwik.dev/core";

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

export default component$<
  ImageCompareProps &
    Omit<
      PropsOf<"div">,
      "before" | "after" | "beforeAlt" | "afterAlt" | "defaultPosition" | "class" | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    before,
    after,
    beforeAlt = "Before",
    afterAlt = "After",
    defaultPosition = 50,
    class: className,
    style,
    onPointerDown$,
    onPointerMove$,
    onPointerUp$,
    onPointerCancel$,
    ...attributes
  }) => {
    const moved = useSignal<number | null>(null);
    const dragging = useSignal(false);
    const position = useComputed$(() => Math.min(100, Math.max(0, moved.value ?? defaultPosition)));

    const onDown = $((target: EventTarget | null, pointerId: number, clientX: number) => {
      dragging.value = true;
      capturePointer(target, pointerId);
      moved.value = comparePosition(target, clientX);
    });

    const onMove = $((target: EventTarget | null, clientX: number) => {
      if (dragging.value) moved.value = comparePosition(target, clientX);
    });

    const onKey = $((key: string, shift: boolean) => {
      const next = compareStep(key, position.value, shift);
      if (next !== null) moved.value = next;
    });

    return (
      <div
        role="presentation"
        class={[
          "group relative w-full select-none overflow-hidden rounded-lg border touch-none",
          className,
        ]}
        data-image-compare="true"
        style={{ "--position": `${position.value}%`, ...style }}
        onPointerDown$={[
          $((event: PointerEvent, element: Element) =>
            onDown(element, event.pointerId, event.clientX),
          ),
          onPointerDown$,
        ]}
        onPointerMove$={[
          $((event: PointerEvent, element: Element) => onMove(element, event.clientX)),
          onPointerMove$,
        ]}
        onPointerUp$={[$(() => (dragging.value = false)), onPointerUp$]}
        onPointerCancel$={[$(() => (dragging.value = false)), onPointerCancel$]}
        {...attributes}
      >
        <img src={after} alt={afterAlt} class="block w-full" draggable={false} />
        <img
          src={before}
          alt={beforeAlt}
          draggable={false}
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
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position.value)}
          data-image-compare-handle="true"
          class="absolute top-1/2 left-[var(--position)] flex size-8 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border bg-background text-muted-foreground shadow-md transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
          onKeyDown$={[
            sync$((event: KeyboardEvent) => {
              if (
                ["ArrowLeft", "ArrowDown", "ArrowRight", "ArrowUp", "Home", "End"].includes(
                  event.key,
                )
              )
                event.preventDefault();
            }),
            $(async (event: KeyboardEvent) => {
              await onKey(event.key, event.shiftKey);
            }),
          ]}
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
  },
);
//# sourceMappingURL=ImageCompare.tsx.map
