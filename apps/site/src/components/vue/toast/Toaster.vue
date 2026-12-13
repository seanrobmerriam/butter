<script setup lang="ts">
import { TOAST_EVENT, type ToastOptions, installToastGlobal, toastDetail } from "./toast";
import { onMounted, onUnmounted, shallowRef } from "vue";

export type ToasterPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export interface ToasterProps {
  position?: ToasterPosition;
  /** Maximum number of toasts shown at once; the oldest is dismissed when exceeded. */
  max?: number;
}

interface LiveToast {
  id: string;
  options: ToastOptions;
  /** When its current countdown started, and how long it had left then. */
  startedAt: number;
  remaining: number;
}

const positionStyles: Record<ToasterPosition, string> = {
  "top-left": "top-4 left-4",
  "top-center": "top-4 left-1/2 -translate-x-1/2",
  "top-right": "top-4 right-4",
  "bottom-left": "bottom-4 left-4",
  "bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
  "bottom-right": "bottom-4 right-4",
};

const { position = "bottom-right", max = 5 } = defineProps<ToasterProps>();

const toasts = shallowRef<LiveToast[]>([]);
const timers = shallowRef<{ id: string; handle: ReturnType<typeof setTimeout> }[]>([]);

function clearTimer(id: string) {
  timers.value.filter((timer) => timer.id === id).forEach((timer) => clearTimeout(timer.handle));
  timers.value = timers.value.filter((timer) => timer.id !== id);
}

function startTimer(id: string, duration: number) {
  clearTimer(id);
  if (duration <= 0) return;
  timers.value = [...timers.value, { id, handle: setTimeout(() => dismiss(id), duration) }];
  toasts.value = toasts.value.map((item) =>
    item.id === id ? { ...item, startedAt: Date.now(), remaining: duration } : item,
  );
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
  if (!item || item.remaining <= 0) return;
  clearTimer(id);
  toasts.value = toasts.value.map((other) =>
    other.id === id
      ? { ...other, remaining: other.remaining - (Date.now() - other.startedAt) }
      : other,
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
</script>

<template>
  <div
    class="fixed z-50 flex flex-col gap-2 w-full max-w-sm pointer-events-none"
    :class="positionStyles[position]"
    data-toaster="true"
    :data-position="position"
  >
    <div
      v-for="item in toasts"
      :key="item.id"
      role="alert"
      class="group pointer-events-auto relative flex w-full items-start gap-3 overflow-hidden rounded-lg border bg-background p-4 shadow-lg transition-all duration-200 starting:opacity-0"
      data-toast="true"
      :data-type="item.options.type ?? 'default'"
      @mouseenter="pause(item.id)"
      @mouseleave="resume(item.id)"
    >
      <svg
        v-if="item.options.type === 'loading'"
        class="size-5 shrink-0 animate-spin text-muted-foreground"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M21 12a9 9 0 1 1-6.219-8.56" />
      </svg>
      <svg
        v-if="item.options.type === 'success'"
        class="size-5 text-success shrink-0"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
      <svg
        v-if="item.options.type === 'destructive'"
        class="size-5 text-destructive shrink-0"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <line x1="12" x2="12" y1="8" y2="12" />
        <line x1="12" x2="12.01" y1="16" y2="16" />
      </svg>
      <svg
        v-if="item.options.type === 'warning'"
        class="size-5 text-warning shrink-0"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </svg>
      <svg
        v-if="item.options.type === 'info'"
        class="size-5 text-info shrink-0"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4" />
        <path d="M12 8h.01" />
      </svg>
      <div class="flex-1 space-y-1">
        <p v-if="item.options.title" class="text-sm font-semibold">{{ item.options.title }}</p>
        <p
          v-if="item.options.description"
          class="text-sm text-muted-foreground"
        >{{ item.options.description }}</p>
        <button
          v-if="item.options.action"
          type="button"
          class="mt-2 text-sm font-medium underline underline-offset-4 hover:no-underline"
          @click="runAction(item.id)"
        >{{ item.options.action.label }}</button>
      </div>
      <button
        type="button"
        class="absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none group-hover:opacity-100 hover:opacity-100"
        aria-label="Dismiss notification"
        @click="dismiss(item.id)"
      >
        <svg
          class="size-4"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </button>
    </div>
  </div>
</template>
