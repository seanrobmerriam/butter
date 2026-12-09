import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { ownPart, ownTarget } from "../lib/dom";
import { focusFirstItem } from "../lib/menu";
import { isPlatformBrowser } from "@angular/common";
import {
  Component,
  ElementRef,
  InjectionToken,
  Injector,
  type OnDestroy,
  type OnInit,
  PLATFORM_ID,
  afterRenderEffect,
  computed,
  inject,
  input,
  signal,
  untracked,
  viewChild,
} from "@angular/core";

const scope = "[data-menu-sub]";

const idCounter = new InjectionToken<{ next: number }>("idCounter", {
  factory: () => ({ next: 0 }),
});

export const DropdownMenuSubOpenKey = new InjectionToken<{ readonly value: boolean }>(
  "astroaccess.dropdown-menu.sub-open",
);

export const DropdownMenuSubContentIdKey = new InjectionToken<string>(
  "astroaccess.dropdown-menu.sub-content-id",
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
  selector: "uf-dropdown-menu-sub",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    {
      provide: DropdownMenuSubOpenKey,
      useFactory: () => refObject(inject(DropdownMenuSub).isOpen),
    },
    {
      provide: DropdownMenuSubContentIdKey,
      useFactory: () => `${inject(DropdownMenuSub).id}-content`,
    },
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let isOpen = this.isOpen();
    <div
      #root
      role="presentation"
      class="relative"
      data-menu-sub="true"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : isOpen ? 'open' : 'closed'"
      (mouseenter)="show()"
      (mouseleave)="hide()"
      (click)="onClick($event)"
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
export default class DropdownMenuSub implements OnInit, OnDestroy {
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  private readonly root = viewChild<ElementRef<HTMLDivElement>>("root");
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly open = signal(false);
  private readonly byKey = signal(false);
  private readonly timer = signal<ReturnType<typeof setTimeout> | null>(null);
  readonly id = `uf-id-dropdown-menu-sub-${inject(idCounter).next++}`;
  readonly isOpen = computed(() => this.open());

  ngOnInit(): void {
    const currentValue = computed(() => this.open());
    let lastValue = currentValue();
    afterRenderEffect(
      () => {
        const value = currentValue();
        if (Object.is(value, lastValue)) return;
        lastValue = value;
        untracked(() => {
          if (value && this.byKey())
            focusFirstItem(
              ownPart(this.root()?.nativeElement ?? null, "[data-menu-sub-content]", scope),
            );
        });
      },
      { injector: this.injector },
    );
  }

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
    this.byKey.set(false);
    this.open.set(true);
  }

  protected hide() {
    this.clearTimer();
    this.timer.set(
      setTimeout(() => {
        this.open.set(false);
      }, 100),
    );
  }

  protected onClick(event: MouseEvent) {
    if (ownTarget(event.target, event.currentTarget, "[data-menu-sub-trigger]", scope)) {
      this.byKey.set(event.detail === 0);
      this.open.set(true);
    }
  }

  protected onKeydown(event: KeyboardEvent) {
    const self = event.currentTarget;
    if (
      event.key === "ArrowRight" &&
      ownTarget(event.target, self, "[data-menu-sub-trigger]", scope)
    ) {
      this.byKey.set(true);
      this.open.set(true);
    } else if (
      (event.key === "ArrowLeft" || event.key === "Escape") &&
      ownTarget(event.target, self, "[data-menu-sub-content]", scope)
    ) {
      this.open.set(false);
      ownPart(this.root()?.nativeElement ?? null, "[data-menu-sub-trigger]", scope)?.focus();
    }
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=dropdown-menu-sub.ts.map
