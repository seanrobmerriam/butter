import { computed, defineSlots, onMounted, ref, useTemplateRef, type Element } from "@uxfront/unframework";
import "./AvatarGroup.css";

export type AvatarGroupSize = "sm" | "default" | "lg";

export interface AvatarGroupProps {
	/** Shows at most this many avatars (1 to 12), then a "+N" for the rest. */
	max?: number;
	size?: AvatarGroupSize;
}

const overflowSizes: Record<AvatarGroupSize, string> = {
	sm: "size-8 text-xs",
	default: "size-10 text-sm",
	lg: "size-12 text-base",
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

	// The stylesheet hides the avatars past `data-max`.
	return (
		<div ref={root} class="flex -space-x-3" data-avatar-group data-max={max} data-size={size}>
			{slots.default?.()}
			{overflow.value > 0 ? (
				<span
					data-avatar-overflow
					class={[
						"relative flex shrink-0 items-center justify-center rounded-full border-2 border-background bg-muted text-muted-foreground font-medium",
						overflowSizes[size],
					]}
				>
					+{overflow.value}
				</span>
			) : null}
		</div>
	);
}
