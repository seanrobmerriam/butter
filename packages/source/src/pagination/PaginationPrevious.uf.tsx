import { defineSlots, type Element } from "@uxfront/unframework";
import { buttonClasses } from "../button/styles";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { ArrowLeft01Icon } from "../icon/icons";
import type { PaginationSize } from "./PaginationLink.uf.tsx";

export interface PaginationPreviousProps {
	/** Renders an anchor when set, a button otherwise (matches Button). */
	href?: string;
	/** There is no previous page: a button is disabled, and a link loses its href and leaves the tab order. */
	disabled?: boolean;
	size?: PaginationSize;
}

export default function PaginationPrevious({ href, disabled = false, size = "default" }: PaginationPreviousProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<component
			is={href ? "a" : "button"}
			href={href && !disabled ? href : undefined}
			type={href ? undefined : "button"}
			disabled={href ? undefined : disabled}
			aria-disabled={href && disabled ? "true" : undefined}
			tabindex={href && disabled ? -1 : undefined}
			rel={href ? "prev" : undefined}
			data-slot="pagination-previous"
			data-size={size}
			data-disabled={disabled ? "" : undefined}
			class={[buttonClasses("ghost", size), "rtl:[&_svg]:rotate-180"]}
		>
			<HugeIcon icon={ArrowLeft01Icon} />
			<span>{slots.default?.() ?? "Previous"}</span>
		</component>
	);
}
