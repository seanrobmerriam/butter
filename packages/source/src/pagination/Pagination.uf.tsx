import { computed, defineModel } from "@uxfront/unframework";
import PaginationEllipsis from "./PaginationEllipsis.uf.tsx";
import PaginationLink, { type PaginationSize } from "./PaginationLink.uf.tsx";
import PaginationNext from "./PaginationNext.uf.tsx";
import PaginationPrevious from "./PaginationPrevious.uf.tsx";
import { pageHref, pageItems } from "./pages";

export interface PaginationProps {
	/** The number of pages. */
	total: number;
	/** How many pages show on each side of the current one before an ellipsis. */
	siblings?: number;
	/** Links each page: `{page}` is replaced by its number. Without it, pages are buttons that set `page`. */
	href?: string;
	size?: PaginationSize;
	/** Names the navigation landmark for screen readers. */
	label?: string;
}

/**
 * Page navigation: previous, the pages around the current one, and next. The list is built here,
 * since a list item must be the list's own child (a component's host element can't sit between).
 */
export default function Pagination({ total, siblings = 1, href, size = "default", label = "Pagination" }: PaginationProps) {
	/** The current page, from 1. */
	const page = defineModel<number>("page", { default: 1 });
	const items = computed(() => pageItems(page.value, total, siblings));

	function selectPage(next: number | null) {
		if (next !== null) page.value = next;
	}

	return (
		<nav
			aria-label={label}
			class="mx-auto flex w-full justify-center"
			data-slot="pagination"
			data-page={page.value}
			data-total={total}
			data-siblings={siblings}
			data-size={size}
		>
			<ul class="flex flex-row flex-wrap items-center gap-1">
				<li>
					<PaginationPrevious
						href={href !== undefined ? pageHref(href, Math.max(1, page.value - 1)) : undefined}
						disabled={page.value <= 1}
						size={size}
						onClick={() => (page.value = Math.max(1, page.value - 1))}
					/>
				</li>
				{items.value.map((item) => (
					<li key={item.key}>
						{item.page === null ? (
							<PaginationEllipsis size={size} />
						) : (
							<PaginationLink
								href={href !== undefined ? pageHref(href, item.page) : undefined}
								isActive={item.page === page.value}
								size={size}
								data-page={item.page}
								onClick={() => selectPage(item.page)}
							>
								{item.page}
							</PaginationLink>
						)}
					</li>
				))}
				<li>
					<PaginationNext
						href={href !== undefined ? pageHref(href, Math.min(total, page.value + 1)) : undefined}
						disabled={page.value >= total}
						size={size}
						onClick={() => (page.value = Math.min(total, page.value + 1))}
					/>
				</li>
			</ul>
		</nav>
	);
}
