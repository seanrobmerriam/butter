import { defineSlots, type Element } from "@uxfront/unframework";

export interface MessageContentProps {
	/** Shows three pulsing dots while there's no text yet. */
	loading?: boolean;
	/** What the dots mean, for screen readers. */
	loadingLabel?: string;
}

/** A Message's text, and anything else in it, such as a Tool or Sources. */
export default function MessageContent({ loading = false, loadingLabel = "Writing a reply" }: MessageContentProps) {
	const slots = defineSlots<{ default?(): Element }>();
	return (
		<div
			class="flex max-w-full min-w-0 flex-col gap-3 text-sm leading-relaxed [overflow-wrap:anywhere] in-[[data-slot=message]:not([data-from=user])]:w-full in-[[data-slot=message][data-from=user]]:rounded-2xl in-[[data-slot=message][data-from=user]]:bg-secondary in-[[data-slot=message][data-from=user]]:px-4 in-[[data-slot=message][data-from=user]]:py-2.5 in-[[data-slot=message][data-from=user]]:text-secondary-foreground in-[[data-slot=message][data-from=system]]:text-muted-foreground"
			data-slot="message-content"
			data-loading={loading ? "" : undefined}
		>
			{loading ? (
				<span role="status" class="flex h-6 items-center gap-1">
					<span class="sr-only">{loadingLabel}</span>
					<span class="size-1.5 animate-pulse rounded-full bg-muted-foreground motion-reduce:animate-none" aria-hidden="true" />
					<span class="size-1.5 animate-pulse rounded-full bg-muted-foreground [animation-delay:200ms] motion-reduce:animate-none" aria-hidden="true" />
					<span class="size-1.5 animate-pulse rounded-full bg-muted-foreground [animation-delay:400ms] motion-reduce:animate-none" aria-hidden="true" />
				</span>
			) : null}
			{slots.default?.()}
		</div>
	);
}
