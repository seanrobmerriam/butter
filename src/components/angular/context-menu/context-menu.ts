import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { ownPart, ownTarget } from "../lib/dom";
import { closesMenu, focusFirstItem, inSubmenu } from "../lib/menu";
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
  signal,
  untracked,
  viewChild,
} from "@angular/core";

export interface ContextMenuPosition {
  x: number;
  y: number;
}

const scope = "[data-context-menu]";

export const ContextMenuOpenKey = new InjectionToken<{ readonly value: boolean }>(
  "astroaccess.context-menu.open",
);

export const ContextMenuPositionKey = new InjectionToken<{ readonly value: ContextMenuPosition }>(
  "astroaccess.context-menu.position",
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
  selector: "uf-context-menu",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    { provide: ContextMenuOpenKey, useFactory: () => refObject(inject(ContextMenu).isOpen) },
    { provide: ContextMenuPositionKey, useFactory: () => refObject(inject(ContextMenu).at) },
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let isOpen = this.isOpen();
    <div
      #root
      role="presentation"
      class="relative"
      data-context-menu="true"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : isOpen ? 'open' : 'closed'"
      (contextmenu)="onContextmenu($event)"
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
export default class ContextMenu implements OnInit, OnDestroy {
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  private readonly root = viewChild<ElementRef<HTMLDivElement>>("root");
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly onDocumentClick = (event: MouseEvent) => {
    const target = event.target;
    if (
      this.open() &&
      target instanceof Node &&
      !ownPart(this.root()?.nativeElement ?? null, "[data-menu-content]", scope)?.contains(target)
    ) {
      this.open.set(false);
    }
  };
  private readonly open = signal(false);
  private readonly position = signal<ContextMenuPosition>({ x: 0, y: 0 });
  readonly isOpen = computed(() => this.open());
  readonly at = computed(() => this.position());

  constructor() {
    afterNextRender(() => {
      document.addEventListener("click", this.onDocumentClick);
    });
  }

  ngOnInit(): void {
    const currentValue = computed(() => this.open());
    let lastValue = currentValue();
    afterRenderEffect(
      () => {
        const value = currentValue();
        if (Object.is(value, lastValue)) return;
        lastValue = value;
        untracked(() => {
          if (value)
            focusFirstItem(
              ownPart(this.root()?.nativeElement ?? null, "[data-menu-content]", scope),
            );
        });
      },
      { injector: this.injector },
    );
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      document.removeEventListener("click", this.onDocumentClick);
    }
  }

  protected onContextmenu(event: MouseEvent) {
    if (!ownTarget(event.target, event.currentTarget, "[data-context-menu-trigger]", scope)) return;
    this.position.set({ x: event.clientX, y: event.clientY });
    this.open.set(true);
  }

  protected onClick(event: MouseEvent) {
    if (closesMenu(event.target, this.root()?.nativeElement ?? null)) this.open.set(false);
  }

  protected onKeydown(event: KeyboardEvent) {
    if (!this.open()) return;
    if (
      (event.key === "Escape" && !inSubmenu(event.target, this.root()?.nativeElement ?? null)) ||
      event.key === "Tab"
    )
      this.open.set(false);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=context-menu.ts.map
