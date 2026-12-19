import { defineSlots, type Element } from "@uxfront/unframework";

export interface BreadcrumbLinkProps {
	href: string;
}

export default function BreadcrumbLink({ href }: BreadcrumbLinkProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<a
			href={href}
			class="rounded-sm transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
			data-slot="breadcrumb-link"
		>
			{slots.default?.()}
		</a>
	);
}
