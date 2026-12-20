import { defineSlots, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { PanelLeftIcon } from "../icon/icons";
import { requestSidebarToggle } from "./toggle";

export interface SidebarTriggerProps {
	/** The id of the sidebar it toggles; without it, the nearest one. With it, the trigger also shows whether that sidebar is open. */
	target?: string;
	/** The button's accessible name. */
	label?: string;
}

export default function SidebarTrigger({ target, label = "Toggle sidebar" }: SidebarTriggerProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<button
			type="button"
			class="inline-flex size-8 items-center justify-center rounded-md text-sm font-medium transition-colors outline-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
			data-sidebar-trigger
			data-slot="sidebar-trigger"
			aria-label={label}
			aria-controls={target}
			onClick={(event) => requestSidebarToggle(event.currentTarget, target)}
		>
			{slots.default?.() ?? <HugeIcon icon={PanelLeftIcon} class="size-4" />}
		</button>
	);
}
