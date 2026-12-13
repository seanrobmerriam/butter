import { computed, defineEmits, defineSlots, ref, type Element } from "@uxfront/unframework";
import { cellText, cellValue, compareCells } from "./sort";

export type SortDirection = "ascending" | "descending";

export interface TableColumn {
	/** The row field this column shows. */
	key: string;
	label: string;
	/** Renders a sort button in the head; clicking cycles ascending/descending. */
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
}

const sortIcon = "size-3.5";

/**
 * A data table. Its rows and cells are rendered from `columns` and `rows`, since a table's
 * sections can't hold slotted content (the HTML parser moves it). Customize a cell with the `cell`
 * slot, a head with `head`, and add a footer row with `footer`. Sortable columns sort the rows
 * here, numerically when both values are plain numbers (currency and percent signs stripped),
 * alphabetically otherwise, and emit `sort`.
 */
export default function Table<T>({ columns, rows, rowKey, caption }: TableProps<T>) {
	const slots = defineSlots<{
		cell?(props: { row: T; column: TableColumn; value: unknown }): Element;
		head?(props: { column: TableColumn }): Element;
		footer?(props: { columns: TableColumn[] }): Element;
	}>();
	const emit = defineEmits<{ sort: [sort: TableSort] }>();
	const sort = ref<TableSort | null>(null);

	const sortedRows = computed(() => {
		const current = sort.value;
		const indexed = rows.map((row, index) => ({ row, key: rowKey ? String(cellValue(row, rowKey)) : String(index) }));
		if (!current) return indexed;
		const factor = current.direction === "ascending" ? 1 : -1;
		return [...indexed].sort((a, b) => compareCells(cellValue(a.row, current.column), cellValue(b.row, current.column)) * factor);
	});

	function toggleSort(column: string) {
		const current = sort.value;
		const direction: SortDirection =
			current?.column === column && current.direction === "ascending" ? "descending" : "ascending";
		sort.value = { column, direction };
		emit("sort", { column, direction });
	}

	return (
		<div class="relative w-full overflow-auto">
			<table class="w-full caption-bottom text-sm">
				{caption ? <caption class="mt-4 text-sm text-muted-foreground">{caption}</caption> : null}
				<thead class="[&_tr]:border-b">
					<tr class="border-b transition-colors hover:bg-muted/50">
						{columns.map((column) => (
							<th
								key={column.key}
								class={[
									"h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",
									column.class,
								]}
								aria-sort={sort.value?.column === column.key ? sort.value.direction : undefined}
							>
								{column.sortable ? (
									<button
										type="button"
										class="inline-flex items-center gap-1.5 rounded-md transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
										onClick={() => toggleSort(column.key)}
									>
										{slots.head?.({ column }) ?? column.label}
										{sort.value?.column !== column.key ? (
											<svg class="size-3.5 opacity-50" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
												<path d="m7 15 5 5 5-5" />
												<path d="m7 9 5-5 5 5" />
											</svg>
										) : sort.value.direction === "ascending" ? (
											<svg class={sortIcon} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
												<path d="m5 12 7-7 7 7" />
												<path d="M12 19V5" />
											</svg>
										) : (
											<svg class={sortIcon} aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
												<path d="M12 5v14" />
												<path d="m19 12-7 7-7-7" />
											</svg>
										)}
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
							class="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted"
						>
							{columns.map((column) => (
								<td key={column.key} class={["p-4 align-middle [&:has([role=checkbox])]:pr-0", column.class]}>
									{slots.cell?.({ row: entry.row, column, value: cellValue(entry.row, column.key) }) ?? cellText(cellValue(entry.row, column.key))}
								</td>
							))}
						</tr>
					))}
				</tbody>
				{slots.footer ? (
					<tfoot class="border-t bg-muted/50 font-medium [&>tr]:last:border-b-0">
						<tr>
							<td class="p-4 align-middle" colspan={columns.length}>
								{slots.footer?.({ columns })}
							</td>
						</tr>
					</tfoot>
				) : null}
			</table>
		</div>
	);
}
