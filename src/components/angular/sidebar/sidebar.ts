import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { SIDEBAR_TOGGLE, isMobileViewport, readSidebarState, writeSidebarState } from "./toggle";
import { isPlatformBrowser } from "@angular/common";
import {
  Component,
  ElementRef,
  Injector,
  type OnDestroy,
  type OnInit,
  PLATFORM_ID,
  ViewEncapsulation,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  model,
  signal,
  untracked,
  viewChild,
} from "@angular/core";

export interface SidebarProps {
  side?: "left" | "right";
  /**
   * true: collapses off-canvas (width 0). "icon": collapses to a 3rem icon
   * rail on desktop (labels hidden). false: cannot collapse.
   */
  collapsible?: boolean | "icon";
  /** Open at first, when `v-model:open` isn't bound. */
  defaultOpen?: boolean;
  /**
   * localStorage key. When set, the open/collapsed state survives page
   * loads (desktop only; mobile always starts closed).
   */
  persist?: string;
}

@Component({
  selector: "uf-sidebar",
  imports: [Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let side = this.side();
    @let collapsible = this.collapsible();
    @let mobile = this.mobile();
    @let isOpen = this.isOpen();
    @if (mobile && isOpen) {
      <div
        class="fixed inset-0 z-40 bg-black/50"
        aria-hidden="true"
        data-sidebar-backdrop="true"
        (click)="onClick()"
        data-uf-4b96b208=""
      ></div>
    }
    <aside
      #panel
      class="sidebar flex h-full w-64 flex-col bg-sidebar text-sidebar-foreground border-sidebar-border"
      [class]="[side === 'left' ? 'border-r' : 'border-l', this.class()].join(' ')"
      data-sidebar="true"
      [attr.data-side]="'data-side' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-side'] : side"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : isOpen ? 'open' : 'closed'"
      [attr.data-collapsible]="'data-collapsible' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-collapsible'] : collapsible === 'icon' ? 'icon' : collapsible ? 'true' : 'false'"
      [attr.data-mobile]="'data-mobile' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-mobile'] : mobile ? 'true' : 'false'"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [style]="this.style()"
      data-uf-4b96b208=""
    >
      <ng-content />
    </aside>
  `,
  styleUrl: "./Sidebar.uf.tsx.css",
  encapsulation: ViewEncapsulation.None,
})
export default class Sidebar implements OnInit, OnDestroy {
  readonly side = input<"left" | "right", "left" | "right" | undefined>("left", {
    transform: (value) => (value === undefined ? "left" : value),
  });
  readonly collapsible = input<boolean | "icon", boolean | "icon" | undefined>(true, {
    transform: (value) => (value === undefined ? true : value),
  });
  readonly defaultOpen = input<boolean, boolean | undefined>(true, {
    transform: (value) => (value === undefined ? true : value),
  });
  readonly persist = input<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly open = model<boolean>();
  private readonly panel = viewChild<ElementRef<HTMLElement>>("panel");
  private readonly injector = inject(Injector);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly toggle = () => {
    this.open.set(!this.isOpen());
  };
  private readonly onResize = () => {
    const next = isMobileViewport();
    // On mobile, the sidebar starts closed
    if (next && !this.mobile() && this.isOpen()) this.open.set(false);
    this.mobile.set(next);
  };
  protected readonly mobile = signal(false);
  protected readonly isOpen = computed(() => this.open() ?? this.defaultOpen());

  constructor() {
    afterNextRender(() => {
      this.onResize();
      // Restore persisted state (desktop only; mobile always starts closed)
      const stored = this.persist() && !this.mobile() ? readSidebarState(this.persist()!) : null;
      if (stored !== null) this.open.set(stored);
      window.addEventListener("resize", this.onResize);
      this.panel()?.nativeElement.addEventListener(SIDEBAR_TOGGLE, this.toggle);
    });
  }

  ngOnInit(): void {
    let lastIsOpen = this.isOpen();
    effect(
      () => {
        const value = this.isOpen();
        if (Object.is(value, lastIsOpen)) return;
        lastIsOpen = value;
        untracked(() => {
          if (this.persist() && !this.mobile()) writeSidebarState(this.persist()!, value);
        });
      },
      { injector: this.injector },
    );
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener("resize", this.onResize);
    }
  }

  protected onClick() {
    this.open.set(false);
  }
}
//# sourceMappingURL=sidebar.ts.map
