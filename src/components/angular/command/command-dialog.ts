import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import {
  activeElement,
  cancelDefault,
  focusFirst,
  inOwnModal,
  isHotkey,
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
  afterNextRender,
  afterRenderEffect,
  computed,
  inject,
  input,
  model,
  signal,
  untracked,
  viewChild,
} from "@angular/core";

export interface CommandDialogIds {
  content: string;
  title: string;
  description: string;
}

export interface CommandDialogProps {
  /** Cmd/Ctrl + this key toggles the dialog from anywhere in the page; "" turns it off. */
  hotkey?: string;
}

const scope = "[data-command-dialog]";

const idCounter = new InjectionToken<{ next: number }>("idCounter", {
  factory: () => ({ next: 0 }),
});

export const CommandDialogOpenKey = new InjectionToken<{ readonly value: boolean }>(
  "astroaccess.command-dialog.open",
);

export const CommandDialogIdsKey = new InjectionToken<CommandDialogIds>(
  "astroaccess.command-dialog.ids",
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
  selector: "uf-command-dialog",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    { provide: CommandDialogOpenKey, useFactory: () => refObject(inject(CommandDialog).isOpen) },
    {
      provide: CommandDialogIdsKey,
      useFactory: () => {
        const commandDialog = inject(CommandDialog);
        return {
          content: `${commandDialog.id}-content`,
          title: `${commandDialog.id}-title`,
          description: `${commandDialog.id}-description`,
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
      data-command-dialog="true"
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
export default class CommandDialog implements OnInit, OnDestroy {
  readonly hotkey = input<string, string | undefined>("k", {
    transform: (value) => (value === undefined ? "k" : value),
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
  private readonly onHotkey = (event: KeyboardEvent) => {
    if (!isHotkey(event, this.hotkey())) return;
    cancelDefault(event);
    this.open.set(!this.open());
  };
  private readonly returnFocus = signal<HTMLElement | null>(null);
  readonly id = `uf-id-command-dialog-${inject(idCounter).next++}`;
  readonly isOpen = computed(() => this.open());

  constructor() {
    afterNextRender(() => {
      document.addEventListener("keydown", this.onHotkey);
    });
  }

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
              ownPart(this.root()?.nativeElement ?? null, "[data-command-dialog-content]", scope),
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
      document.removeEventListener("keydown", this.onHotkey);
      if (this.open()) unlockScroll();
    }
  }

  protected onClick(event: MouseEvent) {
    const target = event.target;
    const self = event.currentTarget;
    if (ownTarget(target, self, "[data-command-dialog-trigger]", scope)) this.open.set(true);
    else if (
      ownTarget(target, self, "[data-command-dialog-close]", scope) ||
      ownTarget(target, self, "[data-command-dialog-overlay]", scope) ||
      ownTarget(target, self, "[data-command-item]:not([data-disabled='true'])", scope)
    )
      this.open.set(false);
  }

  protected onKeydown(event: KeyboardEvent) {
    if (
      event.key === "Escape" &&
      this.open() &&
      inOwnModal(
        event.target,
        ownPart(this.root()?.nativeElement ?? null, "[data-command-dialog-content]", scope),
      )
    ) {
      this.open.set(false);
    }
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=command-dialog.ts.map
