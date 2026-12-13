import {
  capturePointer,
  closestIndex,
  keyValue,
  percentOf,
  pointerPercent,
  valueAt,
} from "./track";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type QRL,
  component$,
  sync$,
  useComputed$,
  useSignal,
} from "@qwik.dev/core";

export interface SliderProps {
  /** The values at first, when `v-model:value` isn't bound: one for a slider, two for a range. */
  defaultValue?: number[];
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  orientation?: "horizontal" | "vertical";
  /** Submits each value under this name with a form. */
  name?: string;
}

export interface SliderModels {
  value?: number[];
  onValueChange$?: QRL<(value: number[]) => void>;
}

export default component$<
  SliderProps &
    SliderModels &
    Omit<
      PropsOf<"div">,
      | "defaultValue"
      | "min"
      | "max"
      | "step"
      | "disabled"
      | "orientation"
      | "name"
      | "value"
      | "onValueChange$"
      | "class"
      | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    defaultValue = [0],
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    orientation = "horizontal",
    name,
    value: valueProp,
    onValueChange$,
    class: className,
    style,
    ...attributes
  }) => {
    const valueLocal = useSignal<number[]>();
    const value = useComputed$(() => (valueProp === undefined ? valueLocal.value : valueProp));

    const setValue_1 = $(async (next: number[]) => {
      if (valueProp === undefined) valueLocal.value = next;
      await onValueChange$?.(next);
    });

    const track = useSignal<HTMLDivElement>();
    const dragging = useSignal<number | null>(null);
    const values = useComputed$(() => value.value ?? defaultValue);
    const vertical = useComputed$(() => orientation === "vertical");
    const range = useComputed$(() => {
      const list = values.value;
      if (list.length === 1) return { start: 0, size: percentOf(list[0] ?? min, min, max) };
      const sorted = [...list].sort((a, b) => a - b);
      const start = percentOf(sorted[0] ?? min, min, max);
      return { start, size: percentOf(sorted[sorted.length - 1] ?? min, min, max) - start };
    });

    const setValue = $(async (index: number, next: number) => {
      await setValue_1(values.value.map((current, i) => (i === index ? next : current)));
    });

    const onTrackDown = $(async (clientX: number, clientY: number) => {
      const next = valueAt(
        pointerPercent(track.value ?? null, clientX, clientY, vertical.value),
        min,
        max,
        step,
      );
      await setValue(closestIndex(values.value, next), next);
    });

    const onThumbDown = $((index: number, target: EventTarget | null, pointerId: number) => {
      dragging.value = index;
      capturePointer(target, pointerId);
    });

    const onThumbMove = $(async (clientX: number, clientY: number) => {
      const index = dragging.value;
      if (index === null) return;
      await setValue(
        index,
        valueAt(
          pointerPercent(track.value ?? null, clientX, clientY, vertical.value),
          min,
          max,
          step,
        ),
      );
    });

    const onThumbKey = $(async (target: EventTarget | null, key: string) => {
      const index = target instanceof HTMLElement ? Number(target.dataset["index"] ?? "-1") : -1;
      if (index < 0) return;
      const next = keyValue(key, values.value[index] ?? min, min, max, step);
      if (next !== null) await setValue(index, next);
    });

    return (
      <div
        data-slider="true"
        data-orientation={orientation}
        data-disabled={disabled ? "true" : undefined}
        class={[
          "relative flex touch-none select-none justify-center",
          vertical.value ? "h-full min-h-32 w-5" : "w-full h-5 items-center",
          disabled ? "opacity-50 pointer-events-none" : null,
          className,
        ]}
        role="group"
        aria-disabled={disabled ? "true" : "false"}
        style={style}
        {...attributes}
      >
        <div
          ref={track}
          role="presentation"
          class={[
            "relative overflow-hidden rounded-full bg-secondary cursor-pointer",
            vertical.value ? "w-1 h-full" : "h-1 w-full",
          ]}
          data-slider-track="true"
          onPointerDown$={(event) => onTrackDown(event.clientX, event.clientY)}
        >
          <div
            data-slider-range="true"
            class={["absolute bg-primary", vertical.value ? "w-full" : "h-full"]}
            style={
              vertical.value
                ? { bottom: `${range.value.start}%`, height: `${range.value.size}%` }
                : { left: `${range.value.start}%`, width: `${range.value.size}%` }
            }
          />
        </div>
        <div
          role="presentation"
          class="contents"
          onKeyDown$={[
            sync$((event: KeyboardEvent) => {
              if (
                ["ArrowRight", "ArrowUp", "ArrowLeft", "ArrowDown", "Home", "End"].includes(
                  event.key,
                )
              )
                event.preventDefault();
            }),
            $(async (event: KeyboardEvent) => {
              await onThumbKey(event.target, event.key);
            }),
          ]}
        >
          {values.value.map((thumb, index) => (
            <div
              key={index}
              data-slider-thumb="true"
              data-index={index}
              class={[
                "absolute z-[1] block size-3.5 rounded-full border-2 border-primary bg-background",
                "ring-offset-background transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                "cursor-grab active:cursor-grabbing",
                vertical.value
                  ? "left-1/2 -translate-x-1/2 translate-y-1/2"
                  : "top-1/2 -translate-x-1/2 -translate-y-1/2",
              ]}
              style={
                vertical.value
                  ? { bottom: `${percentOf(thumb, min, max)}%` }
                  : { left: `${percentOf(thumb, min, max)}%` }
              }
              role="slider"
              aria-valuemin={min}
              aria-valuemax={max}
              aria-valuenow={thumb}
              aria-orientation={orientation}
              aria-label={values.value.length > 1 ? `Value ${index + 1}` : "Value"}
              tabIndex={disabled ? -1 : 0}
              onPointerDown$={(event, element) => onThumbDown(index, element, event.pointerId)}
              onPointerMove$={(event) => onThumbMove(event.clientX, event.clientY)}
              onPointerUp$={() => (dragging.value = null)}
              onPointerCancel$={() => (dragging.value = null)}
            />
          ))}
        </div>
        {name
          ? values.value.map((thumb, index) => (
              <input key={index} type="hidden" name={name} value={String(thumb)} />
            ))
          : null}
      </div>
    );
  },
);
//# sourceMappingURL=Slider.tsx.map
