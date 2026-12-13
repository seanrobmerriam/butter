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
  model,
  untracked,
  viewChild,
} from "@angular/core";

export interface DropdownMenuProps {
  /** When true, selecting an item does not close the menu (e.g. color pickers). */
  keepOpen?: boolean;
}

const scope = "[data-dropdown]";

const idCounter = new InjectionToken<{ next: number }>("idCounter", {
  factory: () => ({ next: 0 }),
});

export const DropdownMenuOpenKey = new InjectionToken<{ readonly value: boolean }>(
  "astroaccess.dropdown-menu.open",
);

export const DropdownMenuContentIdKey = new InjectionToken<string>(
  "astroaccess.dropdown-menu.content-id",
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
  selector: "uf-dropdown-menu",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    { provide: DropdownMenuOpenKey, useFactory: () => refObject(inject(DropdownMenu).isOpen) },
    { provide: DropdownMenuContentIdKey, useFactory: () => `${inject(DropdownMenu).id}-content` },
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let isOpen = this.isOpen();
    <div
      #root
      role="presentation"
      class="relative inline-block text-left"
      data-dropdown="true"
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
export default class DropdownMenu implements OnInit, OnDestroy {
  readonly keepOpen = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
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
  private readonly onDocumentClick = (event: MouseEvent) => {
    const target = event.target;
    if (this.open() && target instanceof Node && !this.root()?.nativeElement.contains(target))
      this.open.set(false);
  };
  readonly id = `uf-id-dropdown-menu-${inject(idCounter).next++}`;
  readonly isOpen = computed(() => this.open());

  constructor() {
    afterNextRender(() => {
      document.addEventListener("click", this.onDocumentClick);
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

  protected onClick(event: MouseEvent) {
    if (ownTarget(event.target, event.currentTarget, "[data-menu-trigger]", scope))
      this.open.set(!this.open());
    else if (!this.keepOpen() && closesMenu(event.target, this.root()?.nativeElement ?? null))
      this.open.set(false);
  }

  protected onKeydown(event: KeyboardEvent) {
    if (!this.open()) return;
    if (event.key === "Escape" && !inSubmenu(event.target, this.root()?.nativeElement ?? null)) {
      this.open.set(false);
      ownPart(this.root()?.nativeElement ?? null, "[data-menu-trigger]", scope)?.focus();
    } else if (event.key === "Tab") {
      this.open.set(false);
    }
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=dropdown-menu.ts.map
