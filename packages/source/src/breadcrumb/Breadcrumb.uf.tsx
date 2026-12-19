import { defineSlots, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowRight01Icon } from "../icon/icons";

export interface BreadcrumbItemData {
	label: string;
	/** Links the item; the last item is the current page and never links. */
	href?: string;
}

export interface BreadcrumbProps {
	items: BreadcrumbItemData[];
	/** Names the navigation landmark for screen readers. */
	label?: string;
}

/**
 * A breadcrumb trail. Its items are data rather than child components, since a list item must
 * be the list's own child (a component's host element can't sit between them). Customize an
 * item with the `item` slot (BreadcrumbLink, BreadcrumbPage and BreadcrumbEllipsis fit there),
 * and the separator with `separator`. The default separator flips in right-to-left pages.
 */
export default function Breadcrumb({ items, label = "Breadcrumb" }: BreadcrumbProps) {
	const slots = defineSlots<{
		item?(props: { item: BreadcrumbItemData; index: number; current: boolean }): Element;
		separator?(): Element;
	}>();
	return (
		<nav aria-label={label} data-slot="breadcrumb">
			<ol class="flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground sm:gap-2.5">
				{items.map((item, index) => (
					<li key={index} class="inline-flex items-center gap-1.5 sm:gap-2.5" data-slot="breadcrumb-item">
						{index > 0 ? (
							<span
								aria-hidden="true"
								class="inline-flex [&_svg]:size-3.5 rtl:[&_svg]:rotate-180"
								data-slot="breadcrumb-separator"
							>
								{slots.separator?.() ?? <HugeIcon icon={ArrowRight01Icon} />}
							</span>
						) : null}
						{slots.item?.({ item, index, current: index === items.length - 1 }) ??
							(index === items.length - 1 ? (
								<span aria-current="page" class="font-normal text-foreground" data-slot="breadcrumb-page">
									{item.label}
								</span>
							) : item.href ? (
								<a
									href={item.href}
									class="rounded-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
									data-slot="breadcrumb-link"
								>
									{item.label}
								</a>
							) : (
								<span>{item.label}</span>
							))}
					</li>
				))}
			</ol>
		</nav>
	);
}
