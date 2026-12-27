import { computed, defineModel, ref, useTemplateRef } from "@uxfront/unframework";
import { capturePointer, closestIndex, isRtl, keyValue, percentOf, pointerPercent, valueAt } from "./track";

export type SliderSize = "xs" | "sm" | "default" | "lg" | "xl";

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
	/** Names each thumb for screen readers, such as `["Minimum", "Maximum"]`. Defaults to "Value", or "Value 1", "Value 2"… */
	thumbLabels?: string[];
	/** Track thickness and thumb size. */
	size?: SliderSize;
}

const horizontalSizes: Record<SliderSize, string> = { xs: "h-3", sm: "h-3.5", default: "h-4", lg: "h-5", xl: "h-6" };
const verticalSizes: Record<SliderSize, string> = { xs: "w-3", sm: "w-3.5", default: "w-4", lg: "w-5", xl: "w-6" };
const horizontalTracks: Record<SliderSize, string> = { xs: "h-0.5", sm: "h-1", default: "h-1.5", lg: "h-2", xl: "h-2.5" };
const verticalTracks: Record<SliderSize, string> = { xs: "w-0.5", sm: "w-1", default: "w-1.5", lg: "w-2", xl: "w-2.5" };
const thumbSizes: Record<SliderSize, string> = { xs: "size-3", sm: "size-3.5", default: "size-4", lg: "size-5", xl: "size-6" };

/**
 * A slider with one thumb per value (`v-model:value`). Drag a thumb, click the track to move the
 * nearest one, or use the arrows, Page Up, Page Down, Home and End on a focused thumb.
 */
export default function Slider({
	defaultValue = [0],
	min = 0,
	max = 100,
	step = 1,
	disabled = false,
	orientation = "horizontal",
	name,
	thumbLabels,
	size = "default",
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
		const next = keyValue(key, values.value[index] ?? min, min, max, step, isRtl(track.value));
		if (next !== null) setValue(index, next);
	}

	return (
		<div
			data-slot="slider"
			data-orientation={orientation}
			data-size={size}
			data-disabled={disabled ? "true" : undefined}
			data-min={min}
			data-max={max}
			data-step={step}
			class={[
				"relative flex touch-none select-none justify-center",
				vertical.value ? "h-full min-h-32" : "w-full items-center",
				vertical.value ? verticalSizes[size] : horizontalSizes[size],
				disabled ? "opacity-50 pointer-events-none" : null,
			]}
			role="group"
			aria-disabled={disabled ? "true" : undefined}
		>
			<div
				ref={track}
				role="presentation"
				class={[
					"relative overflow-hidden rounded-full bg-muted-foreground/20 cursor-pointer",
					vertical.value ? "h-full" : "w-full",
					vertical.value ? verticalTracks[size] : horizontalTracks[size],
				]}
				data-slot="slider-track"
				onPointerdown={(event) => onTrackDown(event.clientX, event.clientY)}
			>
				<div
					data-slot="slider-range"
					class={["absolute bg-primary", vertical.value ? "w-full" : "h-full"]}
					style={
						vertical.value
							? { bottom: `${range.value.start}%`, height: `${range.value.size}%` }
							: { insetInlineStart: `${range.value.start}%`, width: `${range.value.size}%` }
					}
				/>
			</div>
			<div
				role="presentation"
				class="contents"
				onKeydown={(event) => {
					if (["ArrowRight", "ArrowUp", "ArrowLeft", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(event.key))
						event.preventDefault();
					onThumbKey(event.target, event.key);
				}}
			>
				{values.value.map((thumb, index) => (
					<div
						key={index}
						data-slot="slider-thumb"
						data-index={index}
						class={[
							"absolute z-[1] block rounded-full border-2 border-primary bg-background shadow-sm",
							"transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
							"cursor-grab active:cursor-grabbing",
							thumbSizes[size],
							vertical.value
								? "left-1/2 -translate-x-1/2 translate-y-1/2"
								: "top-1/2 -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2",
						]}
						style={
							vertical.value
								? { bottom: `${percentOf(thumb, min, max)}%` }
								: { insetInlineStart: `${percentOf(thumb, min, max)}%` }
						}
						role="slider"
						aria-valuemin={min}
						aria-valuemax={max}
						aria-valuenow={thumb}
						aria-orientation={orientation}
						aria-disabled={disabled ? "true" : undefined}
						aria-label={thumbLabels?.[index] ?? (values.value.length > 1 ? `Value ${index + 1}` : "Value")}
						tabindex={disabled ? -1 : 0}
						onPointerdown={(event) => onThumbDown(index, event.currentTarget, event.pointerId)}
						onPointermove={(event) => onThumbMove(event.clientX, event.clientY)}
						onPointerup={() => (dragging.value = null)}
						onPointercancel={() => (dragging.value = null)}
					/>
				))}
			</div>
			{name
				? values.value.map((thumb, index) => (
						<input key={index} type="hidden" name={name} value={String(thumb)} data-slot="slider-input" />
					))
				: null}
		</div>
	);
}
