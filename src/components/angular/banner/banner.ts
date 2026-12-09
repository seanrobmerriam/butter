import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { isDismissed, rememberDismissed } from "./dismissal";
import { NgTemplateOutlet } from "@angular/common";
import {
  Component,
  Directive,
  ElementRef,
  TemplateRef,
  afterNextRender,
  computed,
  contentChild,
  inject,
  input,
  output,
  signal,
  viewChild,
} from "@angular/core";

export type BannerVariant = "default" | "muted" | "dark" | "outline";

export type BannerPosition = "static" | "top" | "bottom";

export type BannerAlign = "stretch" | "start" | "center" | "end";

export interface BannerProps {
  /**
   * Unique key. When set, dismissing the banner is remembered in
   * localStorage so it stays hidden on future page loads.
   */
  storageKey?: string;
  dismissible?: boolean;
  /**
   * "dark" inverts the theme tokens (near-black in light mode);
   * "outline" is a clean bordered card on the page background.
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
};
const floatingAlign: Record<BannerAlign, string> = {
  // w-auto: the width must come from inset-x-4, not the base w-full
  stretch: "inset-x-4 w-auto",
  start: "left-4 w-max max-w-[calc(100vw-2rem)]",
  center: "left-1/2 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2",
  end: "right-4 w-max max-w-[calc(100vw-2rem)]",
};

/**
 * Class names as Vue's `normalizeClass` reads them (ADR-0065): a string as it is, an array's
 * entries and an object's keys whose values are truthy, Angular's `[class]` taking the string.
 */
function classNames(value: unknown): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(classNames).filter(Boolean).join(" ");
  if (!value || typeof value !== "object") return "";
  return Object.entries(value)
    .flatMap(([key, on]) => (on ? [key] : []))
    .join(" ");
}

/** A template of `Banner`'s `actions` slot, which takes no `let-` variable (ADR-0056). */
@Directive({ selector: "ng-template[ufBannerActions]" })
export class BannerActions {
  static ngTemplateContextGuard(
    _directive: BannerActions,
    _context: unknown,
  ): _context is Record<never, never> {
    return true;
  }
}

@Component({
  selector: "uf-banner",
  imports: [NgTemplateOutlet, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let storageKey = this.storageKey();
    @let dismissible = this.dismissible();
    @let variant = this.variant();
    @let floating = this.floating();
    @let align = this.align();
    @let dismissed = this.dismissed();
    @let edge = this.edge();
    <div
      class="flex w-full flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2.5 text-sm"
      [class]="classNames([variantClasses[variant], floating
        ? ['fixed z-50 rounded-lg shadow-lg', edge === 'top' ? 'top-4' : 'bottom-4', floatingAlign[align]]
        : edge === 'top'
        	? 'fixed inset-x-0 top-0 z-50'
        	: edge === 'bottom'
        		? 'fixed inset-x-0 bottom-0 z-50'
        		: null, dismissed ? 'hidden' : null, this.class()])"
      data-banner="true"
      [attr.data-banner-key]="'data-banner-key' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-banner-key'] : storageKey"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <div
        class="flex flex-1 flex-wrap items-center gap-x-3 gap-y-1"
        [class]="floating && align !== 'stretch' ? 'justify-start' : 'justify-center'"
      >
        <ng-content />
      </div>
      @if (this.actionsTemplate()) {
        <div
          class="flex shrink-0 items-center gap-2"
          [class]="floating && (align === 'start' || align === 'end') ? 'basis-full' : null"
        >
          @if (this.actionsTemplate(); as template) {
            <ng-container [ngTemplateOutlet]="template" />
          }
        </div>
      }
      @if (dismissible) {
        <button
          type="button"
          class="shrink-0 rounded-md p-1 opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current"
          data-banner-dismiss="true"
          aria-label="Dismiss banner"
          (click)="onDismiss()"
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
      }
    </div>
    <ng-content select="[ufBannerActions]" />
  `,
})
export default class Banner {
  readonly storageKey = input<string>();
  readonly dismissible = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly variant = input<BannerVariant, BannerVariant | undefined>("default", {
    transform: (value) => (value === undefined ? "default" : value),
  });
  readonly position = input<BannerPosition, BannerPosition | undefined>("static", {
    transform: (value) => (value === undefined ? "static" : value),
  });
  readonly floating = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly align = input<BannerAlign, BannerAlign | undefined>("stretch", {
    transform: (value) => (value === undefined ? "stretch" : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly dismiss = output<void>();
  protected readonly actionsTemplate = contentChild(BannerActions, { read: TemplateRef });
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly dismissed = signal(false);
  protected readonly edge = computed(() =>
    this.floating() && this.position() === "static" ? "bottom" : this.position(),
  );
  protected readonly floatingAlign = floatingAlign;
  protected readonly variantClasses = variantClasses;
  protected readonly classNames = classNames;

  constructor() {
    afterNextRender(() => {
      if (this.storageKey() && isDismissed(this.storageKey()!)) this.dismissed.set(true);
    });
  }

  protected onDismiss() {
    this.dismissed.set(true);
    if (this.storageKey()) rememberDismissed(this.storageKey()!);
    this.dismiss.emit();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=banner.ts.map
