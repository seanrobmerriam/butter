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

export interface AlertDialogIds {
  content: string;
  title: string;
  description: string;
}

const scope = "[data-alert-dialog]";

const idCounter = new InjectionToken<{ next: number }>("idCounter", {
  factory: () => ({ next: 0 }),
});

export const AlertDialogOpenKey = new InjectionToken<{ readonly value: boolean }>(
  "astroaccess.alert-dialog.open",
);

export const AlertDialogIdsKey = new InjectionToken<AlertDialogIds>("astroaccess.alert-dialog.ids");

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-alert-dialog",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    { provide: AlertDialogOpenKey, useFactory: () => refObject(inject(AlertDialog).isOpen) },
    {
      provide: AlertDialogIdsKey,
      useFactory: () => {
        const alertDialog = inject(AlertDialog);
        return {
          content: `${alertDialog.id}-content`,
          title: `${alertDialog.id}-title`,
          description: `${alertDialog.id}-description`,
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
      data-alert-dialog="true"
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
export default class AlertDialog implements OnInit, OnDestroy {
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
  readonly id = `uf-id-alert-dialog-${inject(idCounter).next++}`;
  readonly isOpen = computed(() => this.open());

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
            focusFirst(
              ownPart(this.root()?.nativeElement ?? null, "[data-alert-dialog-content]", scope),
            );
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
    if (ownTarget(target, self, "[data-alert-dialog-trigger]", scope)) this.open.set(true);
    else if (
      ownTarget(target, self, "[data-alert-dialog-action]", scope) ||
      ownTarget(target, self, "[data-alert-dialog-cancel]", scope)
    )
      this.open.set(false);
  }

  protected onKeydown(event: KeyboardEvent) {
    if (
      event.key === "Escape" &&
      this.open() &&
      inOwnModal(
        event.target,
        ownPart(this.root()?.nativeElement ?? null, "[data-alert-dialog-content]", scope),
      )
    ) {
      this.open.set(false);
    }
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=alert-dialog.ts.map
