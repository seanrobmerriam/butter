// Toast types — "destructive" matches the variant vocabulary used across
// the library (Button, Badge, Alert).
export type ToastType = "default" | "success" | "destructive" | "warning" | "info" | "loading";

export interface ToastAction {
	label: string;
	onClick: () => void;
}

export interface ToastOptions {
	title?: string;
	description?: string;
	type?: ToastType;
	/** Milliseconds before it dismisses itself; 0 keeps it until dismissed. Default 4000. */
	duration?: number;
	action?: ToastAction;
}

export type ToastMessage = Omit<ToastOptions, "type"> | string;

export interface ToastPromiseMessages<T> {
	loading: ToastMessage;
	success: ToastMessage | ((value: T) => ToastMessage);
	error: ToastMessage | ((reason: unknown) => ToastMessage);
}

/** What the Toaster hears: a toast to show or replace (same id), or one to dismiss. */
export type ToastEvent = { kind: "show"; id: string; options: ToastOptions } | { kind: "dismiss"; id: string };

export const TOAST_EVENT = "astroaccess:toast";

function send(detail: ToastEvent): void {
	if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail }));
}

function normalize(options: ToastMessage | ToastOptions, type?: ToastType): ToastOptions {
	const base = typeof options === "string" ? { description: options } : options;
	return type ? { ...base, type } : base;
}

function newId(): string {
	return `toast-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function show(options: ToastOptions | string): string {
	const id = newId();
	send({ kind: "show", id, options: normalize(options) });
	return id;
}

/**
 * Shows a toast in the page's Toaster and returns its id. Works from any framework's code, since
 * it signals the Toaster through a window event.
 */
export const toast = Object.assign(show, {
	success: (options: ToastMessage) => show(normalize(options, "success")),
	destructive: (options: ToastMessage) => show(normalize(options, "destructive")),
	warning: (options: ToastMessage) => show(normalize(options, "warning")),
	info: (options: ToastMessage) => show(normalize(options, "info")),
	dismiss: (id: string) => send({ kind: "dismiss", id }),
	/** Shows a loading toast, then replaces it with the success or error message. */
	promise<T>(promise: Promise<T>, messages: ToastPromiseMessages<T>): Promise<T> {
		const id = show({ ...normalize(messages.loading), type: "loading", duration: 0 });
		const resolve = (message: ToastMessage | ((arg: never) => ToastMessage), arg: unknown): ToastOptions =>
			normalize(typeof message === "function" ? (message as (arg: unknown) => ToastMessage)(arg) : message);
		promise.then(
			(value) => send({ kind: "show", id, options: { ...resolve(messages.success, value), type: "success" } }),
			(reason) => send({ kind: "show", id, options: { ...resolve(messages.error, reason), type: "destructive" } }),
		);
		return promise;
	},
});

/** Reads a toast event's detail. */
export function toastDetail(event: Event): ToastEvent | null {
	return event instanceof CustomEvent ? (event.detail as ToastEvent) : null;
}

/** Exposes `window.toast`, as the Astro Toaster did, for scripts that call it directly. */
export function installToastGlobal(): void {
	(window as unknown as { toast?: typeof toast }).toast = toast;
}
