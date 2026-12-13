import { defineSlots, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowRight01Icon } from "../icon/icons";

export interface PaginationNextProps {
	/** Renders an anchor when set, a button otherwise (matches Button). */
	href?: string;
}

export default function PaginationNext({ href }: PaginationNextProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<component
			is={href ? "a" : "button"}
			href={href}
			type={href ? undefined : "button"}
			aria-label="Go to next page"
			class="inline-flex items-center justify-center gap-1 pl-4 pr-2.5 h-9 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 hover:bg-accent hover:text-accent-foreground"
		>
			<span>{slots.default?.() ?? "Next"}</span>
			<HugeIcon icon={ArrowRight01Icon} class="size-4" />
		</component>
	);
}
