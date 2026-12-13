import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import {
  activeElement,
  focusFirst,
  inOwnModal,
  lockScroll,
  ownPart,
  ownTarget,
  unlockScroll,
} from "../lib/dom";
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
  model,
  signal,
  untracked,
  viewChild,
} from "@angular/core";

export interface SheetIds {
  content: string;
  title: string;
  description: string;
}

export interface SheetProps {
  /** Milliseconds the panel takes to slide in and out. */
  duration?: number;
}

const scope = "[data-sheet]";

const idCounter = new InjectionToken<{ next: number }>("idCounter", {
  factory: () => ({ next: 0 }),
});

export const SheetOpenKey = new InjectionToken<{ readonly value: boolean }>(
  "astroaccess.sheet.open",
);

export const SheetIdsKey = new InjectionToken<SheetIds>("astroaccess.sheet.ids");

export const SheetDurationKey = new InjectionToken<{ readonly value: number }>(
  "astroaccess.sheet.duration",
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
  selector: "uf-sheet",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    { provide: SheetOpenKey, useFactory: () => refObject(inject(Sheet).isOpen) },
    { provide: SheetDurationKey, useFactory: () => refObject(inject(Sheet).slideDuration) },
    {
      provide: SheetIdsKey,
      useFactory: () => {
        const sheet = inject(Sheet);
        return {
          content: `${sheet.id}-content`,
          title: `${sheet.id}-title`,
          description: `${sheet.id}-description`,
        };
      },
    },
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let isOpen = this.isOpen();
    <div
      #root
      role="presentation"
      data-sheet="true"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : isOpen ? 'open' : 'closed'"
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
export default class Sheet implements OnInit, OnDestroy {
  readonly duration = input<number, number | undefined>(500, {
    transform: (value) => (value === undefined ? 500 : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly open = model<boolean>(false);
  private readonly root = viewChild<ElementRef<HTMLDivElement>>("root");
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly returnFocus = signal<HTMLElement | null>(null);
  readonly id = `uf-id-sheet-${inject(idCounter).next++}`;
  readonly isOpen = computed(() => this.open());
  readonly slideDuration = computed(() => this.duration());

  ngOnInit(): void {
    let lastOpen = this.open();
    afterRenderEffect(
      () => {
        const value = this.open();
        if (Object.is(value, lastOpen)) return;
        lastOpen = value;
        untracked(() => {
          if (value) {
            this.returnFocus.set(activeElement());
            lockScroll();
            focusFirst(ownPart(this.root()?.nativeElement ?? null, "[data-sheet-content]", scope));
          } else {
            unlockScroll();
            this.returnFocus()?.focus();
            this.returnFocus.set(null);
          }
        });
      },
      { injector: this.injector },
    );
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      if (this.open()) unlockScroll();
    }
  }

  protected onClick(event: MouseEvent) {
    const target = event.target;
    const self = event.currentTarget;
    if (ownTarget(target, self, "[data-sheet-trigger]", scope)) this.open.set(true);
    else if (
      ownTarget(target, self, "[data-sheet-close]", scope) ||
      ownTarget(target, self, "[data-sheet-overlay]", scope)
    )
      this.open.set(false);
  }

  protected onKeydown(event: KeyboardEvent) {
    if (
      event.key === "Escape" &&
      this.open() &&
      inOwnModal(
        event.target,
        ownPart(this.root()?.nativeElement ?? null, "[data-sheet-content]", scope),
      )
    ) {
      this.open.set(false);
    }
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=sheet.ts.map
