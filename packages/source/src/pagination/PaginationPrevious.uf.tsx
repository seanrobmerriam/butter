import { defineSlots, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowLeft01Icon } from "../icon/icons";

export interface PaginationPreviousProps {
	/** Renders an anchor when set, a button otherwise (matches Button). */
	href?: string;
}

export default function PaginationPrevious({ href }: PaginationPreviousProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<component
			is={href ? "a" : "button"}
			href={href}
			type={href ? undefined : "button"}
			aria-label="Go to previous page"
			class="inline-flex items-center justify-center gap-1 pl-2.5 pr-4 h-9 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 hover:bg-accent hover:text-accent-foreground"
		>
			<HugeIcon icon={ArrowLeft01Icon} class="size-4" />
			<span>{slots.default?.() ?? "Previous"}</span>
		</component>
	);
}
