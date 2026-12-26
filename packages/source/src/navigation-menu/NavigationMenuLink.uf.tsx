import { defineSlots, type Element } from "@uxfront/unframework";

export interface NavigationMenuLinkProps {
	href: string;
	/** Top-level style matching NavigationMenuTrigger, for items without a panel */
	variant?: "default" | "trigger";
	/** Marks the link as the current page (`aria-current="page"`). */
	active?: boolean;
}

const variantClasses = {
	trigger:
		"inline-flex h-9 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-[current=page]:bg-accent/50",
	default:
		"block select-none rounded-md p-3 text-sm leading-snug no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-[current=page]:bg-accent/50",
};

export default function NavigationMenuLink({ href, variant = "default", active = false }: NavigationMenuLinkProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<a
			href={href}
			class={variantClasses[variant]}
			data-navigation-menu-link
			data-slot="navigation-menu-link"
			data-variant={variant}
			data-active={active ? "" : undefined}
			aria-current={active ? "page" : undefined}
		>
			{slots.default?.()}
		</a>
	);
}
