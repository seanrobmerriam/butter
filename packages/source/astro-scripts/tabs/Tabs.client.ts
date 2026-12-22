// Browser behaviour for the Astro Tabs, which renders on the server only. Its parts can't share
// the selected value, ids or orientation through context there, so this links each tab to its
// panel, selects `defaultValue` (or the `syncKey` URL param), and switches tabs on click and with
// the arrow keys, Home and End, as the other frameworks do. Each change dispatches a `valuechange`
// event with `{ value }`. The build inlines this after every Tabs. It sets up each one once, and
// again after Astro's client-side navigations.
import { enabledTabs, tabForKey } from "../../src/tabs/keys";
import { readSearchParam, tabId, writeSearchParam } from "../../src/tabs/url";
import { stillParsing } from "../shared/parsing";

// This script is inlined once per component on the page, so the id counter lives on window.
function nextCount(): number {
	const shared = window as unknown as { __butteruiCount?: number };
	return (shared.__butteruiCount = (shared.__butteruiCount ?? 0) + 1);
}

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>('[data-slot="tabs"]:not([data-tabs-ready])')) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.tabsReady = "";
		const own = <T extends HTMLElement>(slot: string) =>
			[...root.querySelectorAll<T>(`[data-slot="${slot}"]`)].filter((part) => part.closest('[data-slot="tabs"]') === root);
		const orientation = root.dataset.orientation === "vertical" ? "vertical" : "horizontal";
		const syncKey = root.dataset.syncKey;
		const base = `butterui-tabs-${nextCount()}`;
		const lists = own<HTMLElement>("tabs-list");
		const triggers = own<HTMLButtonElement>("tabs-trigger");
		const panels = own<HTMLElement>("tabs-content");
		let value = (syncKey && readSearchParam(syncKey)) || root.dataset.value || "";

		for (const list of lists) {
			list.dataset.orientation = orientation;
			list.setAttribute("aria-orientation", orientation);
		}
		for (const trigger of triggers) {
			const tab = trigger.dataset.value ?? "";
			trigger.dataset.orientation = orientation;
			trigger.id ||= tabId(base, "trigger", tab);
		}
		for (const panel of panels) {
			const tab = panel.dataset.value ?? "";
			panel.id ||= tabId(base, "panel", tab);
			const trigger = triggers.find((t) => t.dataset.value === tab);
			if (trigger) {
				trigger.setAttribute("aria-controls", panel.id);
				panel.setAttribute("aria-labelledby", trigger.id);
			}
		}

		function render() {
			root.dataset.value = value;
			for (const trigger of triggers) {
				const active = trigger.dataset.value === value;
				trigger.dataset.state = active ? "active" : "inactive";
				trigger.setAttribute("aria-selected", String(active));
				trigger.tabIndex = active ? 0 : -1;
			}
			for (const panel of panels) panel.dataset.state = panel.dataset.value === value ? "active" : "inactive";
			if (syncKey) writeSearchParam(syncKey, value);
		}

		function select(next: string) {
			if (next === value) return;
			value = next;
			render();
			root.dispatchEvent(new CustomEvent("valuechange", { bubbles: true, detail: { value } }));
		}

		root.addEventListener("click", (event) => {
			const trigger = event.target instanceof Element ? event.target.closest<HTMLButtonElement>('[data-slot="tabs-trigger"]') : null;
			if (!trigger || trigger.disabled || !triggers.includes(trigger)) return;
			select(trigger.dataset.value ?? "");
		});
		for (const list of lists) {
			list.addEventListener("keydown", (event) => {
				const tabs = enabledTabs(list);
				const current = tabs.findIndex((tab) => tab === document.activeElement);
				const next = tabForKey(tabs, current, event.key, orientation === "vertical", getComputedStyle(list).direction === "rtl");
				if (!next) return;
				event.preventDefault();
				next.focus();
				select(next.dataset.value ?? "");
			});
		}
		render();
	}
}

setUp();
const flag = "__butteruiTabs";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
