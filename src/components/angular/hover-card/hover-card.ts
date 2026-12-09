import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { isPlatformBrowser } from "@angular/common";
import {
  Component,
  ElementRef,
  InjectionToken,
  type OnDestroy,
  PLATFORM_ID,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from "@angular/core";

export interface HoverCardProps {
  /** Milliseconds the pointer or focus rests on the trigger before the card opens. */
  openDelay?: number;
  /** Milliseconds after the pointer or focus leaves before the card closes. */
  closeDelay?: number;
}

const idCounter = new InjectionToken<{ next: number }>("idCounter", {
  factory: () => ({ next: 0 }),
});

export const HoverCardOpenKey = new InjectionToken<{ readonly value: boolean }>(
  "astroaccess.hover-card.open",
);

export const HoverCardContentIdKey = new InjectionToken<string>(
  "astroaccess.hover-card.content-id",
);

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-hover-card",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    { provide: HoverCardOpenKey, useFactory: () => refObject(inject(HoverCard).isOpen) },
    { provide: HoverCardContentIdKey, useFactory: () => `${inject(HoverCard).id}-content` },
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let isOpen = this.isOpen();
    <div
      role="presentation"
      class="relative inline-block"
      data-hover-card="true"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : isOpen ? 'open' : 'closed'"
      (mouseenter)="show()"
      (mouseleave)="hide()"
      (focusin)="show()"
      (focusout)="hide()"
      (keydown)="onKeydown($event)"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </div>
  `,
})
export default class HoverCard implements OnDestroy {
  readonly openDelay = input<number, number | undefined>(200, {
    transform: (value) => (value === undefined ? 200 : value),
  });
  readonly closeDelay = input<number, number | undefined>(300, {
    transform: (value) => (value === undefined ? 300 : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly platformId = inject(PLATFORM_ID);
  private readonly open = signal(false);
  private readonly timer = signal<ReturnType<typeof setTimeout> | null>(null);
  readonly id = `uf-id-hover-card-${inject(idCounter).next++}`;
  readonly isOpen = computed(() => this.open());

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.clearTimer();
    }
  }

  private clearTimer() {
    if (this.timer() !== null) clearTimeout(this.timer());
    this.timer.set(null);
  }

  protected show() {
    this.clearTimer();
    this.timer.set(
      setTimeout(() => {
        this.open.set(true);
      }, this.openDelay()),
    );
  }

  protected hide() {
    this.clearTimer();
    this.timer.set(
      setTimeout(() => {
        this.open.set(false);
      }, this.closeDelay()),
    );
  }

  protected onKeydown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      this.clearTimer();
      this.open.set(false);
    }
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=hover-card.ts.map
