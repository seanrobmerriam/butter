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

const idCounter = new InjectionToken<{ next: number }>("idCounter", {
  factory: () => ({ next: 0 }),
});

export const TooltipOpenKey = new InjectionToken<{ readonly value: boolean }>(
  "astroaccess.tooltip.open",
);

export const TooltipContentIdKey = new InjectionToken<string>("astroaccess.tooltip.content-id");

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-tooltip",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    { provide: TooltipOpenKey, useFactory: () => refObject(inject(Tooltip).isOpen) },
    { provide: TooltipContentIdKey, useFactory: () => `${inject(Tooltip).id}-content` },
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let isOpen = this.isOpen();
    <div
      role="presentation"
      class="relative inline-block"
      data-tooltip="true"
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
export default class Tooltip implements OnDestroy {
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly platformId = inject(PLATFORM_ID);
  private readonly open = signal(false);
  private readonly timer = signal<ReturnType<typeof setTimeout> | null>(null);
  readonly id = `uf-id-tooltip-${inject(idCounter).next++}`;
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
      }, 0),
    );
  }

  protected hide() {
    this.clearTimer();
    this.timer.set(
      setTimeout(() => {
        this.open.set(false);
      }, 0),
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
//# sourceMappingURL=tooltip.ts.map
