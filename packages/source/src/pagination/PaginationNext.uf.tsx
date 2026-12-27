import { defineSlots, type Element } from "@uxfront/unframework";
import { buttonClasses } from "../button/styles";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowRight01Icon } from "../icon/icons";
import type { PaginationSize } from "./PaginationLink.uf.tsx";

export interface PaginationNextProps {
	/** Renders an anchor when set, a button otherwise (matches Button). */
	href?: string;
	/** There is no next page: a button is disabled, and a link loses its href and leaves the tab order. */
	disabled?: boolean;
	size?: PaginationSize;
}

export default function PaginationNext({ href, disabled = false, size = "default" }: PaginationNextProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<component
			is={href ? "a" : "button"}
			href={href && !disabled ? href : undefined}
			type={href ? undefined : "button"}
			disabled={href ? undefined : disabled}
			aria-disabled={href && disabled ? "true" : undefined}
			tabindex={href && disabled ? -1 : undefined}
			rel={href ? "next" : undefined}
			data-slot="pagination-next"
			data-size={size}
			data-disabled={disabled ? "" : undefined}
			class={[buttonClasses("ghost", size), "rtl:[&_svg]:rotate-180"]}
		>
			<span>{slots.default?.() ?? "Next"}</span>
			<HugeIcon icon={ArrowRight01Icon} />
		</component>
	);
}
