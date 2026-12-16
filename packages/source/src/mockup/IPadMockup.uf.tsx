import { defineSlots, type Element } from "@uxfront/unframework";

export default function IPadMockup() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="@container w-full max-w-3xl" data-slot="ipad-mockup">
			<div class="relative rounded-[5cqw] bg-zinc-950 p-[4cqw] shadow-lg ring-2 ring-zinc-500">
				<div aria-hidden="true" class="absolute top-[1.5cqw] left-1/2 size-[1cqw] -translate-x-1/2 rounded-full bg-zinc-700"></div>
				<div class="relative aspect-4/3 overflow-hidden rounded-[2cqw] bg-background" data-slot="ipad-screen">
					{slots.default?.()}
				</div>
			</div>
		</div>
	);
}
