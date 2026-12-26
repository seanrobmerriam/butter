import { computed, defineSlots, onMounted, ref, useTemplateRef, type Element } from "@uxfront/unframework";
import "./AvatarGroup.css";

export type AvatarGroupSize = "xs" | "sm" | "default" | "lg" | "xl";

export interface AvatarGroupProps {
	/** Shows at most this many avatars (1 to 12), then a "+N" for the rest. */
	max?: number;
	/** Sizes every avatar in the group, and the "+N", whatever size each Avatar has. */
	size?: AvatarGroupSize;
}

// The group's size wins over each avatar's own, so the row lines up. Classes are written out in
// full so Tailwind can find them; AvatarGroup.client.ts (Astro) uses the same ones.
const sizeStyles: Record<AvatarGroupSize, string> = {
	xs: "-space-x-1.5 [&_[data-slot=avatar]]:size-6 [&_[data-slot=avatar]]:text-[10px]",
	sm: "-space-x-2 [&_[data-slot=avatar]]:size-8 [&_[data-slot=avatar]]:text-xs",
	default: "-space-x-3 [&_[data-slot=avatar]]:size-10 [&_[data-slot=avatar]]:text-sm",
	lg: "-space-x-3.5 [&_[data-slot=avatar]]:size-12 [&_[data-slot=avatar]]:text-base",
	xl: "-space-x-4 [&_[data-slot=avatar]]:size-16 [&_[data-slot=avatar]]:text-lg",
};

export default function AvatarGroup({ max, size = "default" }: AvatarGroupProps) {
	const slots = defineSlots<{ default?(): Element }>();
	const root = useTemplateRef<HTMLDivElement>();
	/** How many avatars were passed, counted once the group is in the page. */
	const count = ref(0);
	const overflow = computed(() => (max !== undefined && max > 0 ? Math.max(0, count.value - max) : 0));

	onMounted(() => {
		const avatars = root.value?.querySelectorAll(":scope > :not([data-avatar-overflow])");
		count.value = avatars?.length ?? 0;
	});

	// The stylesheet hides the avatars past `data-max`. A ring in the page's background colour
	// separates the overlapping avatars. In Astro, AvatarGroup.client.ts adds the "+N".
	return (
		<div
			ref={root}
			class={["flex [&_[data-slot=avatar]]:ring-2 [&_[data-slot=avatar]]:ring-background", sizeStyles[size]]}
			data-avatar-group
			data-slot="avatar-group"
			data-max={max}
			data-size={size}
		>
			{slots.default?.()}
			{overflow.value > 0 ? (
				<span data-slot="avatar" data-avatar-overflow class="relative flex shrink-0 items-center justify-center rounded-full bg-muted font-medium text-muted-foreground" aria-label={`${overflow.value} more`}>
					+{overflow.value}
				</span>
			) : null}
		</div>
	);
}
