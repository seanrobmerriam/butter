import { defineSlots, useId, type Element } from "@uxfront/unframework";

export interface CommandGroupProps {
	heading?: string;
}

// Hides itself while none of its items match.
export default function CommandGroup({ heading }: CommandGroupProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const id = useId();
	return (
		<div
			class="overflow-hidden text-foreground [&:not(:has([data-command-item]:not(.hidden)))]:hidden"
			data-command-group
			data-slot="command-group"
			role="group"
			aria-labelledby={heading ? `${id}-heading` : undefined}
		>
			{heading ? (
				<div id={`${id}-heading`} class="px-2 py-1.5 text-xs font-medium text-muted-foreground" data-slot="command-group-heading">
					{heading}
				</div>
			) : null}
			{slots.default?.()}
		</div>
	);
}
