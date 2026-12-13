import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { ownTarget } from "../lib/dom";
import { closesMenu, focusFirstItem, inSubmenu } from "../lib/menu";
import { adjacentMenu, menuContent, menuTrigger, stepMegaItem, within } from "./menubar-nav";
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

const scope = "[data-menubar]";

export const MenubarActiveKey = new InjectionToken<{ readonly value: string | null }>(
  "astroaccess.menubar.active",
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
  selector: "uf-menubar",
  imports: [ScopeAttributes, Fallthrough],
  providers: [{ provide: MenubarActiveKey, useFactory: () => refObject(inject(Menubar).current) }],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    <div
      #root
      role="menubar"
      tabindex="-1"
      class="flex h-9 items-center gap-1 rounded-md border bg-background p-1"
      data-menubar="true"
      (click)="onClick($event)"
      (mouseover)="follow($event.target, $event.currentTarget)"
      (focusin)="follow($event.target, $event.currentTarget)"
      (keydown)="onKeydown_1($event)"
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
export default class Menubar implements OnInit, OnDestroy {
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
      this.active() !== null &&
      target instanceof Node &&
      !this.root()?.nativeElement.contains(target)
    )
      this.active.set(null);
  };
  private readonly active = signal<string | null>(null);
  readonly current = computed(() => this.active());

  constructor() {
    afterNextRender(() => {
      document.addEventListener("click", this.onDocumentClick);
    });
  }

  ngOnInit(): void {
    const currentMenu = computed(() => this.active());
    let lastMenu = currentMenu();
    afterRenderEffect(
      () => {
        const menu = currentMenu();
        if (Object.is(menu, lastMenu)) return;
        lastMenu = menu;
        untracked(() => {
          if (menu !== null) focusFirstItem(menuContent(this.root()?.nativeElement ?? null, menu));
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
    const trigger = ownTarget(event.target, event.currentTarget, "[data-menubar-trigger]", scope);
    const menu = trigger?.dataset["menuId"];
    if (menu !== undefined) this.active.set(this.active() === menu ? null : menu);
    else if (closesMenu(event.target, this.root()?.nativeElement ?? null)) this.active.set(null);
  }

  protected follow(target: EventTarget | null, self: EventTarget | null) {
    const menu = ownTarget(target, self, "[data-menubar-trigger]", scope)?.dataset["menuId"];
    if (this.active() !== null && menu !== undefined && menu !== this.active())
      this.active.set(menu);
  }

  private onKeydown(event: KeyboardEvent) {
    const target = event.target;
    if (
      event.key === "Escape" &&
      this.active() !== null &&
      !inSubmenu(target, this.root()?.nativeElement ?? null)
    ) {
      const menu = this.active()!;
      this.active.set(null);
      menuTrigger(this.root()?.nativeElement ?? null, menu)?.focus();
      return;
    }
    if (event.key === "Tab") {
      this.active.set(null);
      return;
    }
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== "ArrowDown")
      return;
    // Submenus handle their own arrows.
    if (
      inSubmenu(target, this.root()?.nativeElement ?? null) ||
      within(target, "[data-menu-sub-trigger]")
    )
      return;
    const trigger = ownTarget(target, event.currentTarget, "[data-menubar-trigger]", scope);
    if (event.key === "ArrowDown") {
      const menu = trigger?.dataset["menuId"];
      if (menu !== undefined) this.active.set(menu);
      return;
    }
    if (within(target, "[data-menu-mega-item]")) {
      stepMegaItem(target, event.key === "ArrowRight" ? 1 : -1);
      return;
    }
    const from = trigger?.dataset["menuId"] ?? this.active();
    if (from === null || from === undefined) return;
    const next = adjacentMenu(
      this.root()?.nativeElement ?? null,
      from,
      event.key === "ArrowRight" ? 1 : -1,
    );
    if (next === null) return;
    if (trigger && this.active() === null)
      menuTrigger(this.root()?.nativeElement ?? null, next)?.focus();
    else this.active.set(next);
  }

  protected onKeydown_1(event: KeyboardEvent) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight" || event.key === "ArrowDown")
      event.preventDefault();
    this.onKeydown(event);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=menubar.ts.map
