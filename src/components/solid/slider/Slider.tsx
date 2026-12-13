import { KeyedFor } from "../_unframework/KeyedFor";
import { cx } from "../_unframework/cx";
import { styleProperties } from "../_unframework/styleProperties";
import {
  capturePointer,
  closestIndex,
  keyValue,
  percentOf,
  pointerPercent,
  valueAt,
} from "./track";
import {
  type ComponentProps,
  type JSX,
  Show,
  createMemo,
  createSignal,
  mergeProps,
  onCleanup,
  splitProps,
} from "solid-js";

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
  onValueChange?: (value: number[]) => void;
}

export default function Slider(
  rawProps: SliderProps &
    SliderModels &
    Omit<
      ComponentProps<"div">,
      | "defaultValue"
      | "min"
      | "max"
      | "step"
      | "disabled"
      | "orientation"
      | "name"
      | "value"
      | "style"
    > & { style?: JSX.CSSProperties },
) {
  const defaults: Required<
    Pick<SliderProps, "defaultValue" | "min" | "max" | "step" | "disabled" | "orientation">
  > = { defaultValue: [0], min: 0, max: 100, step: 1, disabled: false, orientation: "horizontal" };
  const props = mergeProps(defaults, rawProps);
  const [, others] = splitProps(props, [
    "defaultValue",
    "min",
    "max",
    "step",
    "disabled",
    "orientation",
    "name",
    "value",
    "onValueChange",
    "class",
  ]);

  const [localValue, setLocalValue] = createSignal<number[]>();
  const value = () => (props.value === undefined ? localValue() : props.value);

  function setValue_1(next: number[]) {
    setLocalValue(next);
    props.onValueChange?.(next);
  }

  let track: HTMLDivElement | null = null;
  const [dragging, setDragging] = createSignal<number | null>(null);
  const values = createMemo(() => value() ?? props.defaultValue);
  const vertical = createMemo(() => props.orientation === "vertical");
  const range = createMemo(() => {
    const list = values();
    if (list.length === 1)
      return { start: 0, size: percentOf(list[0] ?? props.min, props.min, props.max) };
    const sorted = [...list].sort((a, b) => a - b);
    const start = percentOf(sorted[0] ?? props.min, props.min, props.max);
    return {
      start,
      size: percentOf(sorted[sorted.length - 1] ?? props.min, props.min, props.max) - start,
    };
  });

  function setValue(index: number, next: number) {
    setValue_1(values().map((current, i) => (i === index ? next : current)));
  }

  function onTrackDown(clientX: number, clientY: number) {
    const next = valueAt(
      pointerPercent(track, clientX, clientY, vertical()),
      props.min,
      props.max,
      props.step,
    );
    setValue(closestIndex(values(), next), next);
  }

  function onThumbDown(index: number, target: EventTarget | null, pointerId: number) {
    setDragging(index);
    capturePointer(target, pointerId);
  }

  function onThumbMove(clientX: number, clientY: number) {
    const index = dragging();
    if (index === null) return;
    setValue(
      index,
      valueAt(
        pointerPercent(track, clientX, clientY, vertical()),
        props.min,
        props.max,
        props.step,
      ),
    );
  }

  function onThumbKey(target: EventTarget | null, key: string) {
    const index = target instanceof HTMLElement ? Number(target.dataset["index"] ?? "-1") : -1;
    if (index < 0) return;
    const next = keyValue(key, values()[index] ?? props.min, props.min, props.max, props.step);
    if (next !== null) setValue(index, next);
  }

  return (
    <div
      data-slider="true"
      data-orientation={props.orientation}
      data-disabled={props.disabled ? "true" : undefined}
      class={cx(
        "relative flex touch-none select-none justify-center",
        vertical() ? "h-full min-h-32 w-5" : "w-full h-5 items-center",
        props.disabled ? "opacity-50 pointer-events-none" : null,
        props.class,
      )}
      role="group"
      aria-disabled={props.disabled ? "true" : "false"}
      {...others}
    >
      <div
        ref={(element) => {
          track = element;
          onCleanup(() => {
            track = null;
          });
        }}
        role="presentation"
        class={cx(
          "relative overflow-hidden rounded-full bg-secondary cursor-pointer",
          vertical() ? "w-1 h-full" : "h-1 w-full",
        )}
        data-slider-track="true"
        onPointerDown={(event) => onTrackDown(event.clientX, event.clientY)}
      >
        <div
          data-slider-range="true"
          class={cx("absolute bg-primary", vertical() ? "w-full" : "h-full")}
          style={styleProperties(
            vertical()
              ? { bottom: `${range().start}%`, height: `${range().size}%` }
              : { left: `${range().start}%`, width: `${range().size}%` },
          )}
        />
      </div>
      <div
        role="presentation"
        class="contents"
        onKeyDown={(event) => {
          if (
            ["ArrowRight", "ArrowUp", "ArrowLeft", "ArrowDown", "Home", "End"].includes(event.key)
          )
            event.preventDefault();
          onThumbKey(event.target, event.key);
        }}
      >
        <KeyedFor each={values()} by={(thumb, index) => index}>
          {(thumb) => (
            <div
              data-slider-thumb="true"
              data-index={thumb.index}
              class={cx(
                "absolute z-[1] block size-3.5 rounded-full border-2 border-primary bg-background",
                "ring-offset-background transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                "cursor-grab active:cursor-grabbing",
                vertical()
                  ? "left-1/2 -translate-x-1/2 translate-y-1/2"
                  : "top-1/2 -translate-x-1/2 -translate-y-1/2",
              )}
              style={styleProperties(
                vertical()
                  ? { bottom: `${percentOf(thumb.value, props.min, props.max)}%` }
                  : { left: `${percentOf(thumb.value, props.min, props.max)}%` },
              )}
              role="slider"
              aria-valuemin={props.min}
              aria-valuemax={props.max}
              aria-valuenow={thumb.value}
              aria-orientation={props.orientation}
              aria-label={values().length > 1 ? `Value ${thumb.index + 1}` : "Value"}
              tabindex={props.disabled ? -1 : 0}
              onPointerDown={(event) =>
                onThumbDown(thumb.index, event.currentTarget, event.pointerId)
              }
              onPointerMove={(event) => onThumbMove(event.clientX, event.clientY)}
              onPointerUp={() => setDragging(null)}
              onPointerCancel={() => setDragging(null)}
            />
          )}
        </KeyedFor>
      </div>
      <Show when={props.name}>
        {(name) => (
          <KeyedFor each={values()} by={(thumb, index) => index}>
            {(thumb) => <input type="hidden" name={name()} value={String(thumb.value)} />}
          </KeyedFor>
        )}
      </Show>
    </div>
  );
}
//# sourceMappingURL=Slider.tsx.map
