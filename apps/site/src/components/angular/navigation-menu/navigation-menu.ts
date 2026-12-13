import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { ownTarget } from "../lib/dom";
import { contentLinks, itemTrigger, leftItem } from "./nav";
import { isPlatformBrowser } from "@angular/common";
import {
  Component,
  ElementRef,
  InjectionToken,
  type OnDestroy,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from "@angular/core";

const scope = "[data-navigation-menu]";
const CLOSE_DELAY = 150;

export const NavigationMenuActiveKey = new InjectionToken<{ readonly value: string | null }>(
  "astroaccess.navigation-menu.active",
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
  selector: "uf-navigation-menu",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    {
      provide: NavigationMenuActiveKey,
      useFactory: () => refObject(inject(NavigationMenu).current),
    },
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    <nav
      #root
      class="relative z-10 flex max-w-max flex-1 items-center justify-center"
      data-navigation-menu="true"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <div
        role="presentation"
        class="contents"
        (click)="onClick($event)"
        (mouseover)="onOver($event.target, $event.currentTarget)"
        (focusin)="cancelClose()"
        (mouseleave)="scheduleClose()"
        (focusout)="onFocusout($event.relatedTarget)"
        (keydown)="onKeydown_1($event)"
      >
        <ng-content />
      </div>
    </nav>
  `,
})
export default class NavigationMenu implements OnDestroy {
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  private readonly root = viewChild<ElementRef<HTMLElement>>("root");
  readonly ufElement = viewChild<ElementRef<HTMLElement>>("ufElement");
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
  private readonly timer = signal<ReturnType<typeof setTimeout> | null>(null);
  readonly current = computed(() => this.active());

  constructor() {
    afterNextRender(() => {
      document.addEventListener("click", this.onDocumentClick);
    });
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      document.removeEventListener("click", this.onDocumentClick);
      this.cancelClose();
    }
  }

  protected cancelClose() {
    clearTimeout(this.timer() ?? undefined);
    this.timer.set(null);
  }

  protected scheduleClose() {
    this.cancelClose();
    this.timer.set(
      setTimeout(() => {
        this.active.set(null);
      }, CLOSE_DELAY),
    );
  }

  private itemOf(target: EventTarget | null, self: EventTarget | null): string | null {
    return ownTarget(target, self, "[data-navigation-menu-item]", scope)?.dataset["itemId"] ?? null;
  }

  protected onClick(event: MouseEvent) {
    const self = event.currentTarget;
    if (!ownTarget(event.target, self, "[data-navigation-menu-trigger]", scope)) return;
    const item = this.itemOf(event.target, self);
    this.cancelClose();
    // Hovering or tapping opens the panel before its click arrives, so only a keyboard click (detail 0) closes it.
    this.active.set(event.detail === 0 && this.active() === item ? null : item);
  }

  protected onOver(target: EventTarget | null, self: EventTarget | null) {
    const item = this.itemOf(target, self);
    this.cancelClose();
    if (item !== null && itemTrigger(this.root()?.nativeElement ?? null, item))
      this.active.set(item);
  }

  protected onFocusout(next: EventTarget | null) {
    if (leftItem(this.root()?.nativeElement ?? null, this.active(), next)) this.scheduleClose();
  }

  private onKeydown(event: KeyboardEvent) {
    const self = event.currentTarget;
    const item = this.itemOf(event.target, self);
    if (event.key === "Escape" && this.active() !== null) {
      const open = this.active()!;
      this.active.set(null);
      itemTrigger(this.root()?.nativeElement ?? null, open)?.focus();
    } else if (
      event.key === "ArrowDown" &&
      item !== null &&
      ownTarget(event.target, self, "[data-navigation-menu-trigger]", scope)
    ) {
      this.active.set(item);
      setTimeout(() => contentLinks(this.root()?.nativeElement ?? null, item)[0]?.focus());
    } else if ((event.key === "ArrowDown" || event.key === "ArrowUp") && item !== null) {
      const links = contentLinks(this.root()?.nativeElement ?? null, item);
      const index = links.findIndex((link) => link === event.target);
      if (index === -1) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      links[(index + step + links.length) % links.length]?.focus();
    }
  }

  protected onKeydown_1(event: KeyboardEvent) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") event.preventDefault();
    this.onKeydown(event);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=navigation-menu.ts.map
