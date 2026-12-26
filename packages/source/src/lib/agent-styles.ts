/** Classes shared by the AI components that open and close with a Collapsible. */

/** A chevron inside a CollapsibleTrigger: points down, and up while the content is open. */
export const chevronClasses =
	"size-4 shrink-0 text-muted-foreground transition-transform duration-200 motion-reduce:transition-none [[data-slot=collapsible-trigger][data-state=open]_&]:rotate-180";

/** An inline row that opens the content below it, such as "Thought for 8 seconds". */
export const inlineTriggerClasses =
	"inline-flex max-w-full items-center gap-2 rounded-md py-1 text-sm text-muted-foreground transition-colors hover:text-foreground";

/** A card's whole header row, which opens the card. */
export const headerTriggerClasses = "flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm";

/** The border around a card-like component. */
export const panelClasses = "w-full rounded-lg border bg-card text-card-foreground";

/** Text for work that's still arriving. */
export const busyTextClasses = "animate-pulse motion-reduce:animate-none";
