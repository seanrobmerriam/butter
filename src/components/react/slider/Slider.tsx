import { cx } from "../_unframework/cx";
import { styleObject } from "../_unframework/styleObject";
import {
  capturePointer,
  closestIndex,
  keyValue,
  percentOf,
  pointerPercent,
  valueAt,
} from "./track";
import { type ComponentPropsWithRef, useLayoutEffect, useMemo, useRef, useState } from "react";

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
  onValueChange?: (value: number[] | undefined) => void;
}

export type SliderAttributes = Omit<
  ComponentPropsWithRef<"div">,
  | "defaultValue"
  | "min"
  | "max"
  | "step"
  | "disabled"
  | "orientation"
  | "name"
  | "value"
  | "onValueChange"
  | "children"
>;

export default function Slider({
  defaultValue = [0],
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  orientation = "horizontal",
  name,
  value: valueProp,
  onValueChange,
  className,
  style,
  ...attributes
}: SliderProps & SliderModels & SliderAttributes) {
  const [localValue, setLocalValue] = useState<{ value: number[] | undefined }>({
    value: undefined,
  });
  const value = valueProp === undefined ? localValue.value : valueProp;
  const valueRef = useRef(value);

  useLayoutEffect(() => {
    valueRef.current = value;
  });

  const track = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState<number | null>(null);
  const draggingRef = useRef(dragging);
  const values = useMemo(() => value ?? defaultValue, [value, defaultValue]);

  function currentValues() {
    return valueRef.current ?? defaultValue;
  }

  const vertical = useMemo(() => orientation === "vertical", [orientation]);

  function currentVertical() {
    return orientation === "vertical";
  }

  const range = useMemo(() => {
    const list = values;
    if (list.length === 1) return { start: 0, size: percentOf(list[0] ?? min, min, max) };
    const sorted = [...list].sort((a, b) => a - b);
    const start = percentOf(sorted[0] ?? min, min, max);
    return { start, size: percentOf(sorted[sorted.length - 1] ?? min, min, max) - start };
  }, [values, min, max]);

  function setValue(index: number, next: number) {
    valueRef.current = currentValues().map((current, i) => (i === index ? next : current));
    setLocalValue({ value: valueRef.current });
    onValueChange?.(valueRef.current);
  }

  function onTrackDown(clientX: number, clientY: number) {
    const next = valueAt(
      pointerPercent(track.current, clientX, clientY, currentVertical()),
      min,
      max,
      step,
    );
    setValue(closestIndex(currentValues(), next), next);
  }

  function onThumbDown(index: number, target: EventTarget | null, pointerId: number) {
    draggingRef.current = index;
    setDragging(draggingRef.current);
    capturePointer(target, pointerId);
  }

  function onThumbMove(clientX: number, clientY: number) {
    const index = draggingRef.current;
    if (index === null) return;
    setValue(
      index,
      valueAt(pointerPercent(track.current, clientX, clientY, currentVertical()), min, max, step),
    );
  }

  function onThumbKey(target: EventTarget | null, key: string) {
    const index = target instanceof HTMLElement ? Number(target.dataset["index"] ?? "-1") : -1;
    if (index < 0) return;
    const next = keyValue(key, currentValues()[index] ?? min, min, max, step);
    if (next !== null) setValue(index, next);
  }

  return (
    <div
      data-slider="true"
      data-orientation={orientation}
      data-disabled={disabled ? "true" : undefined}
      className={cx(
        "relative flex touch-none select-none justify-center",
        vertical ? "h-full min-h-32 w-5" : "w-full h-5 items-center",
        disabled ? "opacity-50 pointer-events-none" : null,
        className,
      )}
      role="group"
      aria-disabled={disabled ? "true" : "false"}
      style={style}
      {...attributes}
    >
      <div
        ref={track}
        role="presentation"
        className={cx(
          "relative overflow-hidden rounded-full bg-secondary cursor-pointer",
          vertical ? "w-1 h-full" : "h-1 w-full",
        )}
        data-slider-track="true"
        onPointerDown={(event) => onTrackDown(event.clientX, event.clientY)}
      >
        <div
          data-slider-range="true"
          className={cx("absolute bg-primary", vertical ? "w-full" : "h-full")}
          style={styleObject(
            vertical
              ? { bottom: `${range.start}%`, height: `${range.size}%` }
              : { left: `${range.start}%`, width: `${range.size}%` },
          )}
        />
      </div>
      <div
        role="presentation"
        className="contents"
        onKeyDown={(event) => {
          if (
            ["ArrowRight", "ArrowUp", "ArrowLeft", "ArrowDown", "Home", "End"].includes(event.key)
          )
            event.preventDefault();
          onThumbKey(event.target, event.key);
        }}
      >
        {values.map((thumb, index) => (
          <div
            key={index}
            data-slider-thumb="true"
            data-index={index}
            className={cx(
              "absolute z-[1] block size-3.5 rounded-full border-2 border-primary bg-background",
              "ring-offset-background transition-colors",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              "cursor-grab active:cursor-grabbing",
              vertical
                ? "left-1/2 -translate-x-1/2 translate-y-1/2"
                : "top-1/2 -translate-x-1/2 -translate-y-1/2",
            )}
            style={styleObject(
              vertical
                ? { bottom: `${percentOf(thumb, min, max)}%` }
                : { left: `${percentOf(thumb, min, max)}%` },
            )}
            role="slider"
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={thumb}
            aria-orientation={orientation}
            aria-label={values.length > 1 ? `Value ${index + 1}` : "Value"}
            tabIndex={disabled ? -1 : 0}
            onPointerDown={(event) => onThumbDown(index, event.currentTarget, event.pointerId)}
            onPointerMove={(event) => onThumbMove(event.clientX, event.clientY)}
            onPointerUp={() => {
              draggingRef.current = null;
              setDragging(draggingRef.current);
            }}
            onPointerCancel={() => {
              draggingRef.current = null;
              setDragging(draggingRef.current);
            }}
          />
        ))}
      </div>
      {name
        ? values.map((thumb, index) => (
            <input key={index} type="hidden" name={name} value={String(thumb)} />
          ))
        : null}
    </div>
  );
}
//# sourceMappingURL=Slider.tsx.map
