import { computed, defineModel, ref, useTemplateRef } from "@uxfront/unframework";
import { capturePointer, closestIndex, keyValue, percentOf, pointerPercent, valueAt } from "./track";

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

/**
 * A slider with one thumb per value (`v-model:value`). Drag a thumb, click the track to move the
 * nearest one, or use the arrows, Home and End on a focused thumb.
 */
export default function Slider({
	defaultValue = [0],
	min = 0,
	max = 100,
	step = 1,
	disabled = false,
	orientation = "horizontal",
	name,
}: SliderProps) {
	const value = defineModel<number[]>("value");
	const track = useTemplateRef<HTMLDivElement>();
	/** The thumb being dragged. */
	const dragging = ref<number | null>(null);
	const values = computed(() => value.value ?? defaultValue);
	const vertical = computed(() => orientation === "vertical");
	const range = computed(() => {
		const list = values.value;
		if (list.length === 1) return { start: 0, size: percentOf(list[0] ?? min, min, max) };
		const sorted = [...list].sort((a, b) => a - b);
		const start = percentOf(sorted[0] ?? min, min, max);
		return { start, size: percentOf(sorted[sorted.length - 1] ?? min, min, max) - start };
	});

	function setValue(index: number, next: number) {
		value.value = values.value.map((current, i) => (i === index ? next : current));
	}

	function onTrackDown(clientX: number, clientY: number) {
		const next = valueAt(pointerPercent(track.value, clientX, clientY, vertical.value), min, max, step);
		setValue(closestIndex(values.value, next), next);
	}

	function onThumbDown(index: number, target: EventTarget | null, pointerId: number) {
		dragging.value = index;
		capturePointer(target, pointerId);
	}

	function onThumbMove(clientX: number, clientY: number) {
		const index = dragging.value;
		if (index === null) return;
		setValue(index, valueAt(pointerPercent(track.value, clientX, clientY, vertical.value), min, max, step));
	}

	function onThumbKey(target: EventTarget | null, key: string) {
		const index = target instanceof HTMLElement ? Number(target.dataset["index"] ?? "-1") : -1;
		if (index < 0) return;
		const next = keyValue(key, values.value[index] ?? min, min, max, step);
		if (next !== null) setValue(index, next);
	}

	return (
		<div
			data-slider
			data-orientation={orientation}
			data-disabled={disabled ? "true" : undefined}
			class={[
				"relative flex touch-none select-none justify-center",
				vertical.value ? "h-full min-h-32 w-5" : "w-full h-5 items-center",
				disabled ? "opacity-50 pointer-events-none" : null,
			]}
			role="group"
			aria-disabled={disabled ? "true" : "false"}
		>
			<div
				ref={track}
				role="presentation"
				class={["relative overflow-hidden rounded-full bg-secondary cursor-pointer", vertical.value ? "w-1 h-full" : "h-1 w-full"]}
				data-slider-track
				onPointerdown={(event) => onTrackDown(event.clientX, event.clientY)}
			>
				<div
					data-slider-range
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
				onKeydown={(event) => {
					if (["ArrowRight", "ArrowUp", "ArrowLeft", "ArrowDown", "Home", "End"].includes(event.key)) event.preventDefault();
					onThumbKey(event.target, event.key);
				}}
			>
			{values.value.map((thumb, index) => (
				<div
					key={index}
					data-slider-thumb
					data-index={index}
					class={[
						"absolute z-[1] block size-3.5 rounded-full border-2 border-primary bg-background",
						"ring-offset-background transition-colors",
						"focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
						"cursor-grab active:cursor-grabbing",
						vertical.value ? "left-1/2 -translate-x-1/2 translate-y-1/2" : "top-1/2 -translate-x-1/2 -translate-y-1/2",
					]}
					style={vertical.value ? { bottom: `${percentOf(thumb, min, max)}%` } : { left: `${percentOf(thumb, min, max)}%` }}
					role="slider"
					aria-valuemin={min}
					aria-valuemax={max}
					aria-valuenow={thumb}
					aria-orientation={orientation}
					aria-label={values.value.length > 1 ? `Value ${index + 1}` : "Value"}
					tabindex={disabled ? -1 : 0}
					onPointerdown={(event) => onThumbDown(index, event.currentTarget, event.pointerId)}
					onPointermove={(event) => onThumbMove(event.clientX, event.clientY)}
					onPointerup={() => (dragging.value = null)}
					onPointercancel={() => (dragging.value = null)}
				/>
			))}
			</div>
			{name
				? values.value.map((thumb, index) => <input key={index} type="hidden" name={name} value={String(thumb)} />)
				: null}
		</div>
	);
}
