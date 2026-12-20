import { onMounted, onUnmounted, ref } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Cancel01Icon } from "../icon/icons";
import {
	toastActionClasses,
	toastClasses,
	toastDescriptionClasses,
	toastDismissClasses,
	toasterClasses,
	toastIcon,
	toastRole,
	toastTitleClasses,
	type ToasterPosition,
} from "./styles";
import { installToastGlobal, TOAST_EVENT, toastDetail, type ToastOptions } from "./toast";

export type { ToasterPosition } from "./styles";

export interface ToasterProps {
	position?: ToasterPosition;
	/** Maximum number of toasts shown at once; the oldest is dismissed when exceeded. */
	max?: number;
	/** Names the notifications region for screen readers. */
	label?: string;
	/** The accessible name of each toast's dismiss button. */
	dismissLabel?: string;
}

interface LiveToast {
	id: string;
	options: ToastOptions;
	/** When its current countdown started, and how long it had left then. */
	startedAt: number;
	remaining: number;
}

/**
 * Shows the toasts `toast()` (from ./toast) sends. A toast dismisses itself after its duration,
 * paused while the pointer or keyboard focus is on it. Put one Toaster in the page.
 */
export default function Toaster({
	position = "bottom-right",
	max = 5,
	label = "Notifications",
	dismissLabel = "Dismiss notification",
}: ToasterProps) {
	const toasts = ref<LiveToast[]>([]);
	const timers = ref<{ id: string; handle: ReturnType<typeof setTimeout> }[]>([]);

	function clearTimer(id: string) {
		timers.value.filter((timer) => timer.id === id).forEach((timer) => clearTimeout(timer.handle));
		timers.value = timers.value.filter((timer) => timer.id !== id);
	}

	function startTimer(id: string, duration: number) {
		clearTimer(id);
		if (duration <= 0) return;
		timers.value = [...timers.value, { id, handle: setTimeout(() => dismiss(id), duration) }];
		toasts.value = toasts.value.map((item) => (item.id === id ? { ...item, startedAt: Date.now(), remaining: duration } : item));
	}

	function dismiss(id: string) {
		clearTimer(id);
		toasts.value = toasts.value.filter((item) => item.id !== id);
	}

	function show(id: string, options: ToastOptions) {
		const duration = options.duration ?? 4000;
		const exists = toasts.value.some((item) => item.id === id);
		if (exists) {
			toasts.value = toasts.value.map((item) => (item.id === id ? { ...item, options } : item));
		} else {
			const kept = toasts.value.slice(Math.max(0, toasts.value.length - max + 1));
			const keptIds = kept.map((item) => item.id);
			const evicted = timers.value.filter((timer) => !keptIds.includes(timer.id));
			evicted.forEach((timer) => clearTimeout(timer.handle));
			timers.value = timers.value.filter((timer) => keptIds.includes(timer.id));
			toasts.value = [...kept, { id, options, startedAt: Date.now(), remaining: duration }];
		}
		startTimer(id, duration);
	}

	function pause(id: string) {
		const item = toasts.value.find((other) => other.id === id);
		if (!item || item.remaining <= 0 || !timers.value.some((timer) => timer.id === id)) return;
		clearTimer(id);
		toasts.value = toasts.value.map((other) =>
			other.id === id ? { ...other, remaining: other.remaining - (Date.now() - other.startedAt) } : other,
		);
	}

	function resume(id: string) {
		const item = toasts.value.find((other) => other.id === id);
		if (item && item.remaining > 0) startTimer(id, item.remaining);
	}

	function runAction(id: string) {
		toasts.value.find((item) => item.id === id)?.options.action?.onClick();
		dismiss(id);
	}

	function onToast(event: Event) {
		const detail = toastDetail(event);
		if (detail?.kind === "show") show(detail.id, detail.options);
		else if (detail?.kind === "dismiss") dismiss(detail.id);
	}

	onMounted(() => {
		installToastGlobal();
		window.addEventListener(TOAST_EVENT, onToast);
	});
	onUnmounted(() => {
		window.removeEventListener(TOAST_EVENT, onToast);
		timers.value.forEach((timer) => clearTimeout(timer.handle));
	});

	return (
		<section
			aria-label={label}
			class={toasterClasses(position)}
			data-toaster
			data-slot="toaster"
			data-position={position}
			data-max={max}
			data-dismiss-label={dismissLabel}
		>
			{toasts.value.map((item) => (
				<div
					key={item.id}
					role={toastRole(item.options.type)}
					class={toastClasses}
					data-toast
					data-slot="toast"
					data-type={item.options.type ?? "default"}
					onMouseenter={() => pause(item.id)}
					onMouseleave={() => resume(item.id)}
					onFocusin={() => pause(item.id)}
					onFocusout={() => resume(item.id)}
				>
					{toastIcon(item.options.type) ? (
						<HugeIcon icon={toastIcon(item.options.type)?.icon ?? Cancel01Icon} class={toastIcon(item.options.type)?.class} />
					) : null}
					<div class="flex-1 space-y-1">
						{item.options.title ? <p class={toastTitleClasses}>{item.options.title}</p> : null}
						{item.options.description ? <p class={toastDescriptionClasses}>{item.options.description}</p> : null}
						{item.options.action ? (
							<button type="button" class={toastActionClasses} onClick={() => runAction(item.id)}>
								{item.options.action.label}
							</button>
						) : null}
					</div>
					<button type="button" class={toastDismissClasses} aria-label={dismissLabel} onClick={() => dismiss(item.id)}>
						<HugeIcon icon={Cancel01Icon} size="sm" />
					</button>
				</div>
			))}
		</section>
	);
}
