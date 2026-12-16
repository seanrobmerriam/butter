import { defineSlots, type Element } from "@uxfront/unframework";

export default function ComputerMockup() {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div class="@container w-full" data-slot="computer-mockup">
			<div class="rounded-[2cqw] bg-zinc-900 p-[1.6cqw] shadow-md">
				<div class="relative aspect-video overflow-hidden rounded-[0.6cqw] bg-background" data-slot="computer-screen">
					{slots.default?.()}
				</div>
			</div>
			<div aria-hidden="true" class="mx-auto h-[10cqw] w-1/6 bg-linear-to-b from-zinc-500 to-zinc-300"></div>
			<div aria-hidden="true" class="mx-auto h-[1.5cqw] w-1/3 rounded-t-full bg-zinc-400"></div>
		</div>
	);
}
