import { defineSlots, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { PanelLeftIcon } from "../icon/icons";
import { requestSidebarToggle } from "./toggle";

export interface SidebarTriggerProps {
	/** The id of the sidebar it toggles; without it, the nearest one. */
	target?: string;
}

export default function SidebarTrigger({ target }: SidebarTriggerProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<button
			type="button"
			class="inline-flex size-8 items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
			data-sidebar-trigger
			aria-label="Toggle sidebar"
			aria-controls={target}
			onClick={(event) => requestSidebarToggle(event.currentTarget, target)}
		>
			{slots.default?.() ?? <HugeIcon icon={PanelLeftIcon} class="size-4" />}
		</button>
	);
}
