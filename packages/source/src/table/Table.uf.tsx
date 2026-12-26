import { computed, defineEmits, defineSlots, ref, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowDown02Icon, ArrowUp02Icon, ArrowUpDownIcon } from "../icon/icons";
import { cellText, cellValue, compareCells } from "./sort";

export type SortDirection = "ascending" | "descending";

export type TableSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface TableColumn {
	/** The row field this column shows. */
	key: string;
	label: string;
	/** Renders a sort button in the head. Clicking it cycles ascending, descending and back to the original order. */
	sortable?: boolean;
	/** Classes for the column's head and cells. */
	class?: string;
}

export interface TableSort {
	column: string;
	direction: SortDirection;
}

export interface TableProps<T> {
	columns: TableColumn[];
	rows: T[];
	/** The row field that identifies a row, for keyed updates. Defaults to the row's index. */
	rowKey?: string;
	caption?: string;
	/** Cell padding and text size. */
	size?: TableSize;
}

const tableSizes: Record<TableSize, string> = {
	xs: "text-xs",
	sm: "text-sm",
	default: "text-sm",
	lg: "text-base",
	xl: "text-base",
};

const headSizes: Record<TableSize, string> = {
	xs: "h-8 px-2",
	sm: "h-10 px-3",
	default: "h-12 px-4",
	lg: "h-14 px-5",
	xl: "h-16 px-6",
};

const cellSizes: Record<TableSize, string> = {
	xs: "px-2 py-1.5",
	sm: "px-3 py-2.5",
	default: "p-4",
	lg: "px-5 py-4",
	xl: "px-6 py-5",
};

/**
 * A data table. Its rows and cells are rendered from `columns` and `rows`, since a table's
 * sections can't hold slotted content (the HTML parser moves it). Customize a cell with the `cell`
 * slot, a head with `head`, and add a footer row with `footer`. Sortable columns sort the rows
 * here, numerically when both values are plain numbers (currency and percent signs stripped),
 * alphabetically otherwise, and emit `sort`. The sort icon follows the head's `aria-sort`.
 */
export default function Table<T>({ columns, rows, rowKey, caption, size = "default" }: TableProps<T>) {
	const slots = defineSlots<{
		cell?(props: { row: T; column: TableColumn; value: unknown }): Element;
		head?(props: { column: TableColumn }): Element;
		footer?(props: { columns: TableColumn[] }): Element;
	}>();
	const emit = defineEmits<{ sort: [sort: TableSort | null] }>();
	const sort = ref<TableSort | null>(null);

	const sortedRows = computed(() => {
		const current = sort.value;
		const indexed = rows.map((row, index) => ({ row, key: rowKey ? String(cellValue(row, rowKey)) : String(index) }));
		if (!current) return indexed;
		const factor = current.direction === "ascending" ? 1 : -1;
		return [...indexed].sort((a, b) => compareCells(cellValue(a.row, current.column), cellValue(b.row, current.column)) * factor);
	});

	// Ascending, then descending, then back to the rows' own order.
	function toggleSort(column: string) {
		const current = sort.value;
		const next: TableSort | null =
			current?.column !== column
				? { column, direction: "ascending" }
				: current.direction === "ascending"
					? { column, direction: "descending" }
					: null;
		sort.value = next;
		emit("sort", next);
	}

	return (
		<div data-table="" data-slot="table" data-size={size} class="relative w-full overflow-auto">
			<table class={["w-full caption-bottom", tableSizes[size]]}>
				{caption ? <caption class="mt-4 text-sm text-muted-foreground">{caption}</caption> : null}
				<thead>
					<tr class="border-b border-border">
						{columns.map((column) => (
							<th
								key={column.key}
								data-column={column.key}
								class={[
									"group/th text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",
									headSizes[size],
									column.class,
								]}
								aria-sort={sort.value?.column === column.key ? sort.value.direction : undefined}
							>
								{column.sortable ? (
									<button
										type="button"
										data-table-sort=""
										class="inline-flex items-center gap-1.5 rounded-md transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
										onClick={() => toggleSort(column.key)}
									>
										{slots.head?.({ column }) ?? column.label}
										<HugeIcon icon={ArrowUpDownIcon} class="size-3.5 opacity-50 group-aria-[sort]/th:hidden" />
										<HugeIcon icon={ArrowUp02Icon} class="hidden size-3.5 group-aria-[sort=ascending]/th:block" />
										<HugeIcon icon={ArrowDown02Icon} class="hidden size-3.5 group-aria-[sort=descending]/th:block" />
									</button>
								) : (
									(slots.head?.({ column }) ?? column.label)
								)}
							</th>
						))}
					</tr>
				</thead>
				<tbody class="[&_tr:last-child]:border-0">
					{sortedRows.value.map((entry) => (
						<tr
							key={entry.key}
							class="border-b border-border transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted"
						>
							{columns.map((column) => (
								<td
									key={column.key}
									data-sort-value={cellText(cellValue(entry.row, column.key))}
									class={["align-middle [&:has([role=checkbox])]:pr-0", cellSizes[size], column.class]}
								>
									{slots.cell?.({ row: entry.row, column, value: cellValue(entry.row, column.key) }) ?? cellText(cellValue(entry.row, column.key))}
								</td>
							))}
						</tr>
					))}
				</tbody>
				{slots.footer ? (
					<tfoot class="border-t border-border bg-muted/50 font-medium">
						<tr>
							<td class={["align-middle", cellSizes[size]]} colspan={columns.length}>
								{slots.footer?.({ columns })}
							</td>
						</tr>
					</tfoot>
				) : null}
			</table>
		</div>
	);
}
