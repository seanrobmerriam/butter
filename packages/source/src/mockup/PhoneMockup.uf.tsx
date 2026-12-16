import { defineSlots, type Element } from "@uxfront/unframework";

export default function PhoneMockup() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="@container relative w-full max-w-xs" data-slot="phone-mockup">
			<div class="rounded-[15cqw] bg-zinc-950 p-[3cqw] shadow-lg ring-2 ring-zinc-500">
				<div class="relative aspect-[9/19.5] overflow-hidden rounded-[12cqw] bg-background" data-slot="phone-screen">
					{slots.default?.()}
				</div>
			</div>
			<div aria-hidden="true" class="absolute top-[5cqw] left-1/2 h-[7cqw] w-[28cqw] -translate-x-1/2 rounded-full bg-black"></div>
		</div>
	);
}
