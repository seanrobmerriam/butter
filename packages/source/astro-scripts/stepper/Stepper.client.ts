// Browser behaviour for the Astro Stepper, which renders on the server only. Its parts can't read
// the active step through context there, so this marks each step completed, active or upcoming,
// labels the triggers, fills the separators, and makes a step active on a click (unless it's
// locked in linear mode), as the other frameworks do. Each change dispatches a `stepchange` event
// with `{ step }`. The build inlines this after every Stepper. It sets up each one once, and again
// after Astro's client-side navigations.
import { isLocked, stepLabel, stepState } from "../../src/stepper/steps";
import { stillParsing } from "../shared/parsing";

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="stepper"]:not([data-stepper-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.stepperReady = "";
		const own = (slot: string) =>
			[...root.querySelectorAll<HTMLElement>(`[data-slot="${slot}"]`)].filter((part) => part.closest('[data-slot="stepper"]') === root);
		const items = own("stepper-item");
		const separators = own("stepper-separator");
		const linear = root.dataset.linear === "true";
		let active = Number(root.dataset.activeStep ?? "0");
		let reached = active;

		function render() {
			root.dataset.activeStep = String(active);
			for (const item of items) {
				const step = Number(item.dataset.step ?? "0");
				const state = stepState(step, active);
				item.dataset.state = state;
				const trigger = item.querySelector<HTMLElement>('[data-slot="stepper-trigger"]');
				if (!trigger) continue;
				trigger.setAttribute("aria-label", stepLabel(step, items.length, state));
				if (state === "active") trigger.setAttribute("aria-current", "step");
				else trigger.removeAttribute("aria-current");
				if (isLocked(step, linear, reached)) trigger.setAttribute("aria-disabled", "true");
				else trigger.removeAttribute("aria-disabled");
			}
			for (const separator of separators) {
				const step = separator.dataset.step === undefined ? -1 : Number(separator.dataset.step);
				separator.dataset.state = step >= 0 && step < active ? "completed" : "upcoming";
			}
		}

		root.addEventListener("click", (event) => {
			const trigger = event.target instanceof Element ? event.target.closest('[data-slot="stepper-trigger"]') : null;
			const item = trigger?.closest<HTMLElement>('[data-slot="stepper-item"]');
			if (!item || !items.includes(item)) return;
			const step = Number(item.dataset.step ?? "-1");
			if (step < 0 || isLocked(step, linear, reached) || step === active) return;
			active = step;
			reached = Math.max(reached, step);
			render();
			root.dispatchEvent(new CustomEvent("stepchange", { bubbles: true, detail: { step } }));
		});
		render();
	}
}

setUp();
const flag = "__butteruiStepper";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
