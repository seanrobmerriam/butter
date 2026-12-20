import { Alert02Icon, CancelCircleIcon, CheckmarkCircle01Icon, InformationCircleIcon, Loading03Icon } from "../icon/icons";
import type { HugeIconData } from "../icon/icon-nodes";
import type { ToastType } from "./toast";

export type ToasterPosition = "top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right";

const positionStyles: Record<ToasterPosition, string> = {
	"top-left": "top-4 left-4",
	"top-center": "top-4 left-1/2 -translate-x-1/2",
	"top-right": "top-4 right-4",
	"bottom-left": "bottom-4 left-4",
	"bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
	"bottom-right": "bottom-4 right-4",
};

/** The Toaster's list, in its corner. Shared with the Astro script, which builds the same markup. */
export function toasterClasses(position: ToasterPosition): string {
	return `pointer-events-none fixed z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2 ${positionStyles[position]}`;
}

export const toastClasses =
	"group pointer-events-auto relative flex w-full items-start gap-3 overflow-hidden rounded-lg border bg-background p-4 pe-10 shadow-lg transition-opacity duration-200 starting:opacity-0 motion-reduce:transition-none";
export const toastTitleClasses = "text-sm font-semibold";
export const toastDescriptionClasses = "text-sm text-muted-foreground";
export const toastActionClasses =
	"mt-2 rounded-sm text-sm font-medium underline underline-offset-4 outline-none hover:no-underline focus-visible:ring-[3px] focus-visible:ring-ring/50";
export const toastDismissClasses =
	"absolute end-2 top-2 inline-flex size-6 items-center justify-center rounded-md text-muted-foreground transition-colors outline-none hover:bg-accent hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50";

const typeIcons: Partial<Record<ToastType, { icon: HugeIconData; class: string }>> = {
	loading: { icon: Loading03Icon, class: "size-5 shrink-0 animate-spin text-muted-foreground motion-reduce:animate-none" },
	success: { icon: CheckmarkCircle01Icon, class: "size-5 shrink-0 text-success-foreground" },
	destructive: { icon: CancelCircleIcon, class: "size-5 shrink-0 text-destructive-foreground" },
	warning: { icon: Alert02Icon, class: "size-5 shrink-0 text-warning-foreground" },
	info: { icon: InformationCircleIcon, class: "size-5 shrink-0 text-info-foreground" },
};

/** The icon a toast of `type` shows, and its classes; a default toast has none. */
export function toastIcon(type: ToastType | undefined): { icon: HugeIconData; class: string } | undefined {
	return type ? typeIcons[type] : undefined;
}

/** Each toast is its own live region: a destructive one interrupts (`alert`), the rest wait (`status`). */
export function toastRole(type: ToastType | undefined): "alert" | "status" {
	return type === "destructive" ? "alert" : "status";
}
