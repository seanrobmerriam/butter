import { computed, defineModel, ref } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowHorizontalIcon } from "../icon/icons";
import { capturePointer } from "../slider/track";
import { comparePosition, compareStep } from "./compare";

export interface ImageCompareProps {
	/** Image shown on the left of the handle */
	before: string;
	/** Image shown on the right of the handle */
	after: string;
	beforeAlt?: string;
	afterAlt?: string;
	/** A caption over the before image's corner, such as "Before". */
	beforeLabel?: string;
	/** A caption over the after image's corner, such as "After". */
	afterLabel?: string;
	/** Initial handle position, 0–100, when `v-model:position` isn't bound */
	defaultPosition?: number;
	/** The handle's accessible name. */
	label?: string;
}

const badge = "pointer-events-none absolute top-2 rounded-md bg-black/60 px-2 py-0.5 text-xs font-medium text-white";

/**
 * Two images with a handle between them (`v-model:position`, 0–100): drag anywhere, or move the
 * focused handle with the arrows (Shift for bigger steps), Page Up and Page Down, Home and End.
 * The images keep their places right to left, as a picture would.
 */
export default function ImageCompare({
	before,
	after,
	beforeAlt = "Before",
	afterAlt = "After",
	beforeLabel,
	afterLabel,
	defaultPosition = 50,
	label = "Compare images",
}: ImageCompareProps) {
	const model = defineModel<number>("position");
	const dragging = ref(false);
	const position = computed(() => Math.min(100, Math.max(0, model.value ?? defaultPosition)));

	function onDown(target: EventTarget | null, pointerId: number, clientX: number) {
		dragging.value = true;
		capturePointer(target, pointerId);
		model.value = comparePosition(target, clientX);
	}

	// Focus moves to the handle once the pointer lets go, so the arrows can fine-tune; the press
	// itself would move focus back to the page.
	function onUp(target: EventTarget | null) {
		dragging.value = false;
		if (target instanceof Element) target.querySelector<HTMLElement>("[data-image-compare-handle]")?.focus({ preventScroll: true });
	}

	function onMove(target: EventTarget | null, clientX: number) {
		if (dragging.value) model.value = comparePosition(target, clientX);
	}

	function onKey(key: string, shift: boolean) {
		const next = compareStep(key, position.value, shift);
		if (next !== null) model.value = next;
	}

	return (
		<div
			role="presentation"
			dir="ltr"
			class="group relative w-full touch-none overflow-hidden rounded-lg border select-none"
			data-image-compare
			data-slot="image-compare"
			style={{ "--position": `${position.value}%` }}
			onPointerdown={(event) => onDown(event.currentTarget, event.pointerId, event.clientX)}
			onPointermove={(event) => onMove(event.currentTarget, event.clientX)}
			onPointerup={(event) => onUp(event.currentTarget)}
			onPointercancel={() => (dragging.value = false)}
		>
			<img src={after} alt={afterAlt} class="block w-full" draggable="false" data-slot="image-compare-after" />
			<img
				src={before}
				alt={beforeAlt}
				draggable="false"
				class="absolute inset-0 size-full object-cover [clip-path:inset(0_calc(100%-var(--position))_0_0)]"
				data-image-compare-before
				data-slot="image-compare-before"
			/>
			{afterLabel ? (
				<span class={[badge, "right-2"]} aria-hidden="true" data-slot="image-compare-after-label">
					{afterLabel}
				</span>
			) : null}
			{beforeLabel ? (
				<span
					class={[badge, "left-2"]}
					aria-hidden="true"
					data-slot="image-compare-before-label"
				>
					{beforeLabel}
				</span>
			) : null}
			<div
				class="absolute inset-y-0 left-[var(--position)] w-px -translate-x-1/2 bg-white/80 shadow-[0_0_8px_rgba(0,0,0,0.3)]"
				aria-hidden="true"
			/>
			<button
				type="button"
				role="slider"
				aria-label={label}
				aria-orientation="horizontal"
				aria-valuemin="0"
				aria-valuemax="100"
				aria-valuenow={Math.round(position.value)}
				aria-valuetext={`${Math.round(position.value)}%`}
				data-image-compare-handle
				data-slot="image-compare-handle"
				class="absolute top-1/2 left-[var(--position)] flex size-8 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border bg-background text-muted-foreground shadow-md transition-transform outline-none after:absolute after:-inset-2 focus-visible:ring-[3px] focus-visible:ring-ring/50 active:scale-95 motion-reduce:transition-none"
				onKeydown={(event) => {
					if (["ArrowLeft", "ArrowDown", "ArrowRight", "ArrowUp", "PageUp", "PageDown", "Home", "End"].includes(event.key)) event.preventDefault();
					onKey(event.key, event.shiftKey);
				}}
			>
				<HugeIcon icon={ArrowHorizontalIcon} class="size-4" />
			</button>
		</div>
	);
}
