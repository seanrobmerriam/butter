import { defineSlots, type Element } from "@uxfront/unframework";

export interface CommandGroupProps {
	heading?: string;
}

// Hides itself while none of its items match.
export default function CommandGroup({ heading }: CommandGroupProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			class="overflow-hidden p-1 text-foreground [&:not(:has([data-command-item]:not(.hidden)))]:hidden"
			data-command-group
			role="group"
			aria-label={heading}
		>
			{heading ? <div class="px-2 py-1.5 text-xs font-medium text-muted-foreground">{heading}</div> : null}
			{slots.default?.()}
		</div>
	);
}
