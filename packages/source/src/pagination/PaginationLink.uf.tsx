import { defineSlots, type Element } from "@uxfront/unframework";
import { buttonClasses, type ButtonSize } from "../button/styles";

export type PaginationSize = ButtonSize;

export interface PaginationLinkProps {
	/** Renders an anchor when set, a button otherwise (matches Button). */
	href?: string;
	/** Marks the current page: outlined, with `aria-current="page"`. */
	isActive?: boolean;
	size?: PaginationSize;
	/** Square link sized for a single icon or page number (matches Button's iconOnly). */
	iconOnly?: boolean;
}

export default function PaginationLink({ href, isActive = false, size = "default", iconOnly = true }: PaginationLinkProps) {
	const slots = defineSlots<{ default?(): Element }>();
	// The current page's outline follows aria-current, so the Astro script only has to move that.
	return (
		<component
			is={href ? "a" : "button"}
			href={href}
			type={href ? undefined : "button"}
			aria-current={isActive ? "page" : undefined}
			data-slot="pagination-link"
			data-size={size}
			data-icon-only={iconOnly ? "" : undefined}
			class={[
				buttonClasses("ghost", size, iconOnly),
				"aria-[current=page]:border aria-[current=page]:border-input aria-[current=page]:bg-background",
			]}
		>
			{slots.default?.()}
		</component>
	);
}
