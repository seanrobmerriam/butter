import { computed, defineEmits, defineSlots, onMounted, ref, type Element } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Cancel01Icon } from "../icon/icons";
import { isDismissed, rememberDismissed } from "./dismissal";

export type BannerVariant =
	| "default"
	| "muted"
	| "dark"
	| "outline"
	| "destructive"
	| "success"
	| "warning"
	| "info"
	| "destructive-solid"
	| "success-solid"
	| "warning-solid"
	| "info-solid";
export type BannerPosition = "static" | "top" | "bottom";
export type BannerAlign = "stretch" | "start" | "center" | "end";

export interface BannerProps {
	/**
	 * Unique key. When set, dismissing the banner is remembered in
	 * localStorage so it stays hidden on future page loads.
	 */
	storageKey?: string;
	/** Shows a close button that hides the banner. */
	dismissible?: boolean;
	/** The close button's name for screen readers. */
	dismissLabel?: string;
	/**
	 * "dark" inverts the theme tokens (near-black in light mode); "outline" is a clean bordered card
	 * on the page background. The tones match Alert's, each with a stronger `-solid` version.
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
	destructive: "bg-destructive/10 text-destructive-foreground",
	success: "bg-success/10 text-success-foreground",
	warning: "bg-warning/10 text-warning-foreground",
	info: "bg-info/10 text-info-foreground",
	"destructive-solid": "bg-destructive-foreground text-background",
	"success-solid": "bg-success-foreground text-background",
	"warning-solid": "bg-warning-foreground text-background",
	"info-solid": "bg-info-foreground text-background",
};

const floatingAlign: Record<BannerAlign, string> = {
	// w-auto: the width must come from inset-x-4, not the base w-full
	stretch: "inset-x-4 w-auto",
	start: "left-4 w-max max-w-[calc(100vw-2rem)]",
	center: "left-1/2 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2",
	end: "right-4 w-max max-w-[calc(100vw-2rem)]",
};

/**
 * A notice strip. A dismissed banner hides and emits `dismiss`. With a `storageKey`, it stays hidden
 * on later visits: such a banner starts hidden and shows once the page's script has checked that it
 * wasn't dismissed, so a dismissed one never flashes on screen. In Astro, Banner.client.ts does the
 * same work in the browser.
 */
export default function Banner({
	storageKey,
	dismissible = false,
	dismissLabel = "Dismiss banner",
	variant = "default",
	position = "static",
	floating = false,
	align = "stretch",
}: BannerProps) {
	const slots = defineSlots<{ default?(): Element; actions?(): Element }>();
	const emit = defineEmits<{ dismiss: [] }>();
	const dismissed = ref(false);
	// A banner with a storageKey waits for the check below before it shows.
	const checked = ref(!storageKey);

	onMounted(() => {
		if (storageKey && isDismissed(storageKey)) dismissed.value = true;
		checked.value = true;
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
				dismissed.value || !checked.value ? "hidden" : null,
			]}
			data-banner
			data-slot="banner"
			data-variant={variant}
			data-position={position}
			data-align={align}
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
						// Corner notices read like a card: actions go on their own row, below the text and the close button
						floating && (align === "start" || align === "end") ? "order-last basis-full" : null,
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
					aria-label={dismissLabel}
					onClick={() => dismiss()}
				>
					<HugeIcon icon={Cancel01Icon} size="sm" />
				</button>
			) : null}
		</div>
	);
}
