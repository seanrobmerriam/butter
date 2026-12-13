import { computed, defineEmits, defineSlots, onMounted, ref, type Element } from "@uxfront/unframework";
import { isDismissed, rememberDismissed } from "./dismissal";

export type BannerVariant = "default" | "muted" | "dark" | "outline";
export type BannerPosition = "static" | "top" | "bottom";
export type BannerAlign = "stretch" | "start" | "center" | "end";

export interface BannerProps {
	/**
	 * Unique key. When set, dismissing the banner is remembered in
	 * localStorage so it stays hidden on future page loads.
	 */
	storageKey?: string;
	dismissible?: boolean;
	/**
	 * "dark" inverts the theme tokens (near-black in light mode);
	 * "outline" is a clean bordered card on the page background.
	 */
	variant?: BannerVariant;
	/**
	 * "static" renders in flow where placed; "top"/"bottom" pin the banner
	 * to the viewport edge.
	 */
	position?: BannerPosition;
	/** Detach from the edge: margins, rounded corners, and a shadow. */
	floating?: boolean;
	/**
	 * Floating only. "stretch" spans the viewport width (minus margins);
	 * "start"/"center"/"end" shrink the banner to its content and place it.
	 */
	align?: BannerAlign;
}

const variantClasses: Record<BannerVariant, string> = {
	default: "bg-primary text-primary-foreground",
	muted: "bg-muted text-foreground",
	dark: "bg-foreground text-background",
	outline: "border bg-background text-foreground",
};

const floatingAlign: Record<BannerAlign, string> = {
	// w-auto: the width must come from inset-x-4, not the base w-full
	stretch: "inset-x-4 w-auto",
	start: "left-4 w-max max-w-[calc(100vw-2rem)]",
	center: "left-1/2 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2",
	end: "right-4 w-max max-w-[calc(100vw-2rem)]",
};

/**
 * A notice strip. A dismissed banner hides and emits `dismiss`; with a `storageKey` it stays
 * hidden on later visits, once the page's script runs (it may show briefly before).
 */
export default function Banner({
	storageKey,
	dismissible = false,
	variant = "default",
	position = "static",
	floating = false,
	align = "stretch",
}: BannerProps) {
	const slots = defineSlots<{ default?(): Element; actions?(): Element }>();
	const emit = defineEmits<{ dismiss: [] }>();
	const dismissed = ref(false);

	onMounted(() => {
		if (storageKey && isDismissed(storageKey)) dismissed.value = true;
	});

	function dismiss() {
		dismissed.value = true;
		if (storageKey) rememberDismissed(storageKey);
		emit("dismiss");
	}

	// Floating implies pinned; default to the bottom like most floating banners
	const edge = computed(() => (floating && position === "static" ? "bottom" : position));

	return (
		<div
			class={[
				"flex w-full flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2.5 text-sm",
				variantClasses[variant],
				floating
					? `fixed z-50 rounded-lg shadow-lg ${edge.value === "top" ? "top-4" : "bottom-4"} ${floatingAlign[align]}`
					: edge.value === "top"
						? "fixed inset-x-0 top-0 z-50"
						: edge.value === "bottom"
							? "fixed inset-x-0 bottom-0 z-50"
							: null,
				dismissed.value ? "hidden" : null,
			]}
			data-banner
			data-banner-key={storageKey}
		>
			<div
				class={[
					"flex flex-1 flex-wrap items-center gap-x-3 gap-y-1",
					// Shrink-to-fit floating banners read better left-aligned
					floating && align !== "stretch" ? "justify-start" : "justify-center",
				]}
			>
				{slots.default?.()}
			</div>
			{slots.actions ? (
				<div
					class={[
						"flex shrink-0 items-center gap-2",
						// Corner notices read like a card: actions go on their own row
						floating && (align === "start" || align === "end") ? "basis-full" : null,
					]}
				>
					{slots.actions?.()}
				</div>
			) : null}
			{dismissible ? (
				<button
					type="button"
					class="shrink-0 rounded-md p-1 opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
					data-banner-dismiss
					aria-label="Dismiss banner"
					onClick={() => dismiss()}
				>
					<svg class="size-4" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
						<path d="M18 6 6 18" />
						<path d="m6 6 12 12" />
					</svg>
				</button>
			) : null}
		</div>
	);
}
