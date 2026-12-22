// Browser behaviour for the Astro Table, which renders on the server only. A sortable head's
// button cycles its column through ascending, descending and the rows' original order. It sorts the
// body's rows by each cell's data-sort-value (the text the cell shows without a `cell` slot), sets
// aria-sort on the head, which also picks the sort icon, and dispatches a `sort` event on the
// table's root with `{ column, direction }`, or null when the original order comes back. The build
// inlines this after every Table. It sets up each table once, and again after Astro's client-side
// navigations.
import { compareCells } from "../../src/table/sort";
import { stillParsing } from "../shared/parsing";

type Direction = "ascending" | "descending";

function setUp() {
	for (const root of document.querySelectorAll<HTMLElement>("[data-table]:not([data-table-ready])")) {
		if (stillParsing(root)) continue;
		// Inside an island it belongs to that island's framework, which runs it.
		if (root.closest("astro-island")) continue;
		root.dataset.tableReady = "";
		const table = root.querySelector("table");
		const body = table?.tBodies[0];
		if (!table || !body) continue;
		const original = [...body.rows];
		const heads = [...(table.tHead?.rows[0]?.cells ?? [])];

		heads.forEach((head, index) => {
			head.querySelector("[data-table-sort]")?.addEventListener("click", () => {
				const current = head.getAttribute("aria-sort");
				const next: Direction | null = current === "ascending" ? "descending" : current === "descending" ? null : "ascending";
				for (const other of heads) other.removeAttribute("aria-sort");
				let rows = original;
				if (next) {
					head.setAttribute("aria-sort", next);
					const factor = next === "ascending" ? 1 : -1;
					const value = (row: HTMLTableRowElement) => row.cells[index]?.dataset.sortValue ?? "";
					rows = [...original].sort((a, b) => compareCells(value(a), value(b)) * factor);
				}
				body.append(...rows);
				const column = head.dataset.column ?? "";
				root.dispatchEvent(new CustomEvent("sort", { bubbles: true, detail: next ? { column, direction: next } : null }));
			});
		});
	}
}

setUp();
const flag = "__butteruiTable";
if (!(flag in window)) {
	Object.assign(window, { [flag]: true });
	document.addEventListener("astro:page-load", setUp);
}
