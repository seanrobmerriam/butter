// Browser behaviour for the Astro Slider, which renders on the server only. Drags a thumb, moves
// the nearest thumb to a click on the track, and handles the arrows, Page Up, Page Down, Home and
// End on a focused thumb, as the other frameworks do. Each change updates the thumbs, the range,
// aria-valuenow and the hidden inputs, then dispatches a `valuechange` event on the slider with
// `{ value }`. The build inlines this after every Slider. It sets up each one once, and again after
// Astro's client-side navigations.
import { SLIDER_KEYS, closestIndex, isRtl, keyValue, percentOf, pointerPercent, valueAt } from "../../src/slider/track";
import { stillParsing } from "../shared/parsing";

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="slider"]:not([data-slider-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.sliderReady = "";
		if (root.dataset.disabled === "true") continue;
		const track = root.querySelector<HTMLElement>('[data-slot="slider-track"]');
		const fill = root.querySelector<HTMLElement>('[data-slot="slider-range"]');
		const thumbs = [...root.querySelectorAll<HTMLElement>('[data-slot="slider-thumb"]')];
		const inputs = [...root.querySelectorAll<HTMLInputElement>('[data-slot="slider-input"]')];
		if (!track || thumbs.length === 0) continue;
		const min = Number(root.dataset.min ?? 0);
		const max = Number(root.dataset.max ?? 100);
		const step = Number(root.dataset.step ?? 1);
		const vertical = root.dataset.orientation === "vertical";
		let values = thumbs.map((thumb) => Number(thumb.getAttribute("aria-valuenow") ?? min));
		let dragging: number | null = null;

		function set(index: number, next: number) {
			if (values[index] === next) return;
			values = values.map((current, i) => (i === index ? next : current));
			thumbs.forEach((thumb, i) => {
				const percent = `${percentOf(values[i] ?? min, min, max)}%`;
				if (vertical) thumb.style.bottom = percent;
				else thumb.style.insetInlineStart = percent;
				thumb.setAttribute("aria-valuenow", String(values[i]));
				if (inputs[i]) inputs[i].value = String(values[i]);
			});
			if (fill) {
				const sorted = [...values].sort((a, b) => a - b);
				const start = values.length === 1 ? 0 : percentOf(sorted[0] ?? min, min, max);
				const end = percentOf(sorted[sorted.length - 1] ?? min, min, max);
				if (vertical) {
					fill.style.bottom = `${start}%`;
					fill.style.height = `${end - start}%`;
				} else {
					fill.style.insetInlineStart = `${start}%`;
					fill.style.width = `${end - start}%`;
				}
			}
			root.dispatchEvent(new CustomEvent("valuechange", { bubbles: true, detail: { value: [...values] } }));
		}

		track.addEventListener("pointerdown", (event) => {
			const next = valueAt(pointerPercent(track, event.clientX, event.clientY, vertical), min, max, step);
			set(closestIndex(values, next), next);
		});
		thumbs.forEach((thumb, index) => {
			thumb.addEventListener("pointerdown", (event) => {
				dragging = index;
				thumb.setPointerCapture(event.pointerId);
			});
			thumb.addEventListener("pointermove", (event) => {
				if (dragging !== index) return;
				set(index, valueAt(pointerPercent(track, event.clientX, event.clientY, vertical), min, max, step));
			});
			thumb.addEventListener("pointerup", () => (dragging = null));
			thumb.addEventListener("pointercancel", () => (dragging = null));
			thumb.addEventListener("keydown", (event) => {
				if (!SLIDER_KEYS.includes(event.key)) return;
				event.preventDefault();
				const next = keyValue(event.key, values[index] ?? min, min, max, step, isRtl(track));
				if (next !== null) set(index, next);
			});
		});
	}
}

setUp();
const flag = "__butteruiSlider";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
