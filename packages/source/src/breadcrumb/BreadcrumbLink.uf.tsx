import { defineSlots, type Element } from "@uxfront/unframework";

export interface BreadcrumbLinkProps {
	href: string;
}

export default function BreadcrumbLink({ href }: BreadcrumbLinkProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<a href={href} class="transition-colors hover:text-foreground">
			{slots.default?.()}
		</a>
	);
}
