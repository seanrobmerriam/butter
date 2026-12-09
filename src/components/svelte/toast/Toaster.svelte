<svelte:options runes={true} preserveWhitespace={false} />

<script lang="ts" module>
  import { TOAST_EVENT, type ToastOptions, installToastGlobal, toastDetail } from "./toast";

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
</script>

<script lang="ts">
  import { onMount } from "svelte";
  import type { ClassValue, SvelteHTMLElements } from "svelte/elements";

  type Props = Omit<
    SvelteHTMLElements["div"],
    "position" | "max" | "children" | "class" | "style" | "ref"
  > &
    ToasterProps & {
      class?: ClassValue;
      style?: string;
      ref?: HTMLElementTagNameMap["div"] | null;
    };

  let {
    position = "bottom-right",
    max = 5,
    class: className,
    style,
    ref = $bindable(null),
    ...attributes
  }: Props = $props();

  let toasts = $state.raw<LiveToast[]>([]);
  let timers = $state.raw<{ id: string; handle: ReturnType<typeof setTimeout> }[]>([]);

  function clearTimer(id: string) {
    timers.filter((timer) => timer.id === id).forEach((timer) => clearTimeout(timer.handle));
    timers = timers.filter((timer) => timer.id !== id);
  }

  function startTimer(id: string, duration: number) {
    clearTimer(id);
    if (duration <= 0) return;
    timers = [...timers, { id, handle: setTimeout(() => dismiss(id), duration) }];
    toasts = toasts.map((item) =>
      item.id === id ? { ...item, startedAt: Date.now(), remaining: duration } : item,
    );
  }

  function dismiss(id: string) {
    clearTimer(id);
    toasts = toasts.filter((item) => item.id !== id);
  }

  function show(id: string, options: ToastOptions) {
    const duration = options.duration ?? 4000;
    const exists = toasts.some((item) => item.id === id);
    if (exists) {
      toasts = toasts.map((item) => (item.id === id ? { ...item, options } : item));
    } else {
      const kept = toasts.slice(Math.max(0, toasts.length - max + 1));
      const keptIds = kept.map((item) => item.id);
      const evicted = timers.filter((timer) => !keptIds.includes(timer.id));
      evicted.forEach((timer) => clearTimeout(timer.handle));
      timers = timers.filter((timer) => keptIds.includes(timer.id));
      toasts = [...kept, { id, options, startedAt: Date.now(), remaining: duration }];
    }
    startTimer(id, duration);
  }

  function pause(id: string) {
    const item = toasts.find((other) => other.id === id);
    if (!item || item.remaining <= 0) return;
    clearTimer(id);
    toasts = toasts.map((other) =>
      other.id === id
        ? { ...other, remaining: other.remaining - (Date.now() - other.startedAt) }
        : other,
    );
  }

  function resume(id: string) {
    const item = toasts.find((other) => other.id === id);
    if (item && item.remaining > 0) startTimer(id, item.remaining);
  }

  function runAction(id: string) {
    toasts.find((item) => item.id === id)?.options.action?.onClick();
    dismiss(id);
  }

  function onToast(event: Event) {
    const detail = toastDetail(event);
    if (detail?.kind === "show") show(detail.id, detail.options);
    else if (detail?.kind === "dismiss") dismiss(detail.id);
  }

  onMount(() => {
    installToastGlobal();
    window.addEventListener(TOAST_EVENT, onToast);
  });

  onMount(() => () => {
    window.removeEventListener(TOAST_EVENT, onToast);
    timers.forEach((timer) => clearTimeout(timer.handle));
  });
</script>

<div
  class={["fixed z-50 flex flex-col gap-2 w-full max-w-sm pointer-events-none", positionStyles[position], className]}
  data-toaster="true"
  data-position={position}
  {style}
  bind:this={ref}
  {...attributes}
>
  {#each toasts as item (item.id)}
    <div
      role="alert"
      class="group pointer-events-auto relative flex w-full items-start gap-3 overflow-hidden rounded-lg border bg-background p-4 shadow-lg transition-all duration-200 starting:opacity-0"
      data-toast="true"
      data-type={item.options.type ?? "default"}
      onmouseenter={() => pause(item.id)}
      onmouseleave={() => resume(item.id)}
    >
      {#if item.options.type === "loading"}
        <svg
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
      {/if}{#if item.options.type === "success"}
        <svg
          class="size-5 text-success shrink-0"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" />
        </svg>
      {/if}{#if item.options.type === "destructive"}
        <svg
          class="size-5 text-destructive shrink-0"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="12" cy="12" r="10" /><line x1="12" x2="12" y1="8" y2="12"
          /><line x1="12" x2="12.01" y1="16" y2="16" />
        </svg>
      {/if}{#if item.options.type === "warning"}
        <svg
          class="size-5 text-warning shrink-0"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"
          /><path d="M12 9v4" /><path d="M12 17h.01" />
        </svg>
      {/if}{#if item.options.type === "info"}
        <svg
          class="size-5 text-info shrink-0"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />
        </svg>
      {/if}<div class="flex-1 space-y-1">
        {#if item.options.title}
          <p class="text-sm font-semibold">{item.options.title}</p>
        {/if}{#if item.options.description}
          <p class="text-sm text-muted-foreground">{item.options.description}</p>
        {/if}{#if item.options.action}
          <button
            type="button"
            class="mt-2 text-sm font-medium underline underline-offset-4 hover:no-underline"
            onclick={() => runAction(item.id)}
          >{item.options.action.label}</button>
        {/if}
      </div
      ><button
        type="button"
        class="absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none group-hover:opacity-100 hover:opacity-100"
        aria-label="Dismiss notification"
        onclick={() => dismiss(item.id)}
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
          <path d="M18 6 6 18" /><path d="m6 6 12 12" />
        </svg>
      </button>
    </div>
  {/each}
</div>
