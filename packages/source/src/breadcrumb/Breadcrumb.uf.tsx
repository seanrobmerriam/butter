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
}

/**
 * A breadcrumb trail. Its items are data rather than child components, since a list item must
 * be the list's own child (a component's host element can't sit between them). Customize an
 * item with the `item` slot (BreadcrumbLink, BreadcrumbPage and BreadcrumbEllipsis fit there),
 * and the separator with `separator`.
 */
export default function Breadcrumb({ items }: BreadcrumbProps) {
	const slots = defineSlots<{
		item?(props: { item: BreadcrumbItemData; index: number; current: boolean }): Element;
		separator?(): Element;
	}>();
	return (
		<nav aria-label="breadcrumb">
			<ol class="flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground sm:gap-2.5">
				{items.map((item, index) => (
					<li key={index} class="inline-flex items-center gap-1.5">
						{index > 0 ? (
							<span role="presentation" aria-hidden="true" class="[&>svg]:size-3.5">
								{slots.separator?.() ?? <HugeIcon icon={ArrowRight01Icon} />}
							</span>
						) : null}
						{slots.item?.({ item, index, current: index === items.length - 1 }) ??
							(index === items.length - 1 ? (
								<span role="link" aria-disabled="true" aria-current="page" class="font-normal text-foreground">
									{item.label}
								</span>
							) : item.href ? (
								<a href={item.href} class="transition-colors hover:text-foreground">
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
