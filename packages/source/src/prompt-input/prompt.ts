export type PromptInputStatus = "ready" | "submitted" | "streaming";

/**
 * Whether a key press sends the prompt: Enter without Shift, and not the Enter that accepts a word
 * in an input method for Japanese, Chinese or Korean (Safari reports that one only as key code 229).
 */
export function sendsOn(event: KeyboardEvent): boolean {
	return event.key === "Enter" && !event.shiftKey && !event.isComposing && event.keyCode !== 229;
}

/** Classes of an attached file and its remove button, shared with the Astro script. */
export const attachmentClasses = "flex max-w-48 items-center gap-1.5 rounded-md border bg-secondary py-1 ps-2 pe-1 text-xs text-secondary-foreground";
export const attachmentRemoveClasses =
	"inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50";
