import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { TOAST_EVENT, type ToastOptions, installToastGlobal, toastDetail } from "./toast";
import { isPlatformBrowser } from "@angular/common";
import {
  Component,
  ElementRef,
  type OnDestroy,
  PLATFORM_ID,
  afterNextRender,
  inject,
  input,
  signal,
  viewChild,
} from "@angular/core";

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

@Component({
  selector: "uf-toaster",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let position = this.position();
    @let toasts = this.toasts();
    <div
      class="fixed z-50 flex flex-col gap-2 w-full max-w-sm pointer-events-none"
      [class]="[positionStyles[position], this.class()].join(' ')"
      data-toaster="true"
      [attr.data-position]="'data-position' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-position'] : position"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      @for (item of toasts; track item.id) {
        <div
          role="alert"
          class="group pointer-events-auto relative flex w-full items-start gap-3 overflow-hidden rounded-lg border bg-background p-4 shadow-lg transition-all duration-200 starting:opacity-0"
          data-toast="true"
          [attr.data-type]="item.options.type ?? 'default'"
          (mouseenter)="pause(item.id)"
          (mouseleave)="resume(item.id)"
        >
          @if (item.options.type === "loading") {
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
          }
          @if (item.options.type === "success") {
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
              <circle cx="12" cy="12" r="10" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          }
          @if (item.options.type === "destructive") {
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
              <circle cx="12" cy="12" r="10" />
              <line x1="12" x2="12" y1="8" y2="12" />
              <line x1="12" x2="12.01" y1="16" y2="16" />
            </svg>
          }
          @if (item.options.type === "warning") {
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
              <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
              <path d="M12 9v4" />
              <path d="M12 17h.01" />
            </svg>
          }
          @if (item.options.type === "info") {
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
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4" />
              <path d="M12 8h.01" />
            </svg>
          }
          <div class="flex-1 space-y-1">
            @if (item.options.title) {
              <p class="text-sm font-semibold">{{ item.options.title }}</p>
            }
            @if (item.options.description) {
              <p class="text-sm text-muted-foreground">{{ item.options.description }}</p>
            }
            @if (item.options.action) {
              <button
                type="button"
                class="mt-2 text-sm font-medium underline underline-offset-4 hover:no-underline"
                (click)="runAction(item.id)"
              >{{ item.options.action.label }}</button>
            }
          </div>
          <button
            type="button"
            class="absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none group-hover:opacity-100 hover:opacity-100"
            aria-label="Dismiss notification"
            (click)="dismiss(item.id)"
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
      }
    </div>
  `,
})
export default class Toaster implements OnDestroy {
  readonly position = input<ToasterPosition, ToasterPosition | undefined>("bottom-right", {
    transform: (value) => (value === undefined ? "bottom-right" : value),
  });
  readonly max = input<number, number | undefined>(5, {
    transform: (value) => (value === undefined ? 5 : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly platformId = inject(PLATFORM_ID);
  private readonly onToast = (event: Event) => {
    const detail = toastDetail(event);
    if (detail?.kind === "show") this.show(detail.id, detail.options);
    else if (detail?.kind === "dismiss") this.dismiss(detail.id);
  };
  protected readonly toasts = signal<LiveToast[]>([]);
  private readonly timers = signal<{ id: string; handle: ReturnType<typeof setTimeout> }[]>([]);
  protected readonly positionStyles = positionStyles;

  constructor() {
    afterNextRender(() => {
      installToastGlobal();
      window.addEventListener(TOAST_EVENT, this.onToast);
    });
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener(TOAST_EVENT, this.onToast);
      this.timers().forEach((timer) => clearTimeout(timer.handle));
    }
  }

  private clearTimer(id: string) {
    this.timers()
      .filter((timer) => timer.id === id)
      .forEach((timer) => clearTimeout(timer.handle));
    this.timers.set(this.timers().filter((timer) => timer.id !== id));
  }

  private startTimer(id: string, duration: number) {
    this.clearTimer(id);
    if (duration <= 0) return;
    this.timers.set([
      ...this.timers(),
      { id, handle: setTimeout(() => this.dismiss(id), duration) },
    ]);
    this.toasts.set(
      this.toasts().map((item) =>
        item.id === id ? { ...item, startedAt: Date.now(), remaining: duration } : item,
      ),
    );
  }

  protected dismiss(id: string) {
    this.clearTimer(id);
    this.toasts.set(this.toasts().filter((item) => item.id !== id));
  }

  private show(id: string, options: ToastOptions) {
    const duration = options.duration ?? 4000;
    const exists = this.toasts().some((item) => item.id === id);
    if (exists) {
      this.toasts.set(this.toasts().map((item) => (item.id === id ? { ...item, options } : item)));
    } else {
      const kept = this.toasts().slice(Math.max(0, this.toasts().length - this.max() + 1));
      const keptIds = kept.map((item) => item.id);
      const evicted = this.timers().filter((timer) => !keptIds.includes(timer.id));
      evicted.forEach((timer) => clearTimeout(timer.handle));
      this.timers.set(this.timers().filter((timer) => keptIds.includes(timer.id)));
      this.toasts.set([...kept, { id, options, startedAt: Date.now(), remaining: duration }]);
    }
    this.startTimer(id, duration);
  }

  protected pause(id: string) {
    const item = this.toasts().find((other) => other.id === id);
    if (!item || item.remaining <= 0) return;
    this.clearTimer(id);
    this.toasts.set(
      this.toasts().map((other) =>
        other.id === id
          ? { ...other, remaining: other.remaining - (Date.now() - other.startedAt) }
          : other,
      ),
    );
  }

  protected resume(id: string) {
    const item = this.toasts().find((other) => other.id === id);
    if (item && item.remaining > 0) this.startTimer(id, item.remaining);
  }

  protected runAction(id: string) {
    this.toasts()
      .find((item) => item.id === id)
      ?.options.action?.onClick();
    this.dismiss(id);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=toaster.ts.map
