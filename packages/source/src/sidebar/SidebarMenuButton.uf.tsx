import { defineSlots, type Element } from "@uxfront/unframework";

export interface SidebarMenuButtonProps {
	/** Renders the button as a link. */
	href?: string;
	isActive?: boolean;
	type?: "button" | "submit" | "reset";
}

const classes =
	"flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-[3px] focus-visible:ring-sidebar-ring/50 data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground [&_svg]:size-4 [&_svg]:shrink-0";

export default function SidebarMenuButton({ href, isActive = false, type = "button" }: SidebarMenuButtonProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<component
			is={href ? "a" : "button"}
			href={href}
			type={href ? undefined : type}
			class={classes}
			data-sidebar-menu-button
			data-slot="sidebar-menu-button"
			data-active={isActive ? "true" : "false"}
			aria-current={isActive && href ? "page" : undefined}
		>
			{slots.default?.()}
		</component>
	);
}
