import { defineSlots, type Element } from "@uxfront/unframework";

export interface BrowserMockupProps {
	/** The address shown in the toolbar. */
	url?: string;
}

export default function BrowserMockup({ url = "example.com" }: BrowserMockupProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="w-full overflow-hidden rounded-xl border bg-background shadow-sm" data-slot="browser-mockup">
			<div class="grid grid-cols-[1fr_4fr_1fr] items-center gap-2 border-b bg-muted px-3 py-2">
				<div aria-hidden="true" class="flex gap-1.5">
					<span class="size-2.5 rounded-full bg-red-400"></span>
					<span class="size-2.5 rounded-full bg-amber-400"></span>
					<span class="size-2.5 rounded-full bg-green-400"></span>
				</div>
				<div class="truncate rounded-md bg-background px-2 py-1 text-center text-xs text-muted-foreground">{url}</div>
			</div>
			<div class="relative min-h-32" data-slot="browser-screen">
				{slots.default?.()}
			</div>
		</div>
	);
}
