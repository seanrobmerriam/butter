import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import HugeIcon from "../icon/huge-icon";
import { Cancel01Icon } from "../icon/icons";
import { focusEdge } from "../lib/dom";
import { SheetDurationKey, SheetIdsKey, SheetOpenKey } from "./sheet";
import {
  Component,
  ElementRef,
  Injector,
  type OnInit,
  computed,
  inject,
  input,
  untracked,
  viewChild,
} from "@angular/core";

export type SheetSide = "top" | "right" | "bottom" | "left";

export interface SheetContentProps {
  side?: SheetSide;
  /** Detach the panel from the screen edges with margins and rounded corners */
  floating?: boolean;
  showCloseButton?: boolean;
}

const sideStyles: Record<SheetSide, string> = {
  top: "inset-x-0 top-0 border-b",
  right: "inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
  bottom: "inset-x-0 bottom-0 border-t",
  left: "inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
};
const floatingSideStyles: Record<SheetSide, string> = {
  top: "inset-x-2 top-2 rounded-lg border",
  right: "inset-y-2 right-2 w-3/4 rounded-lg border sm:max-w-sm",
  bottom: "inset-x-2 bottom-2 rounded-lg border",
  left: "inset-y-2 left-2 w-3/4 rounded-lg border sm:max-w-sm",
};
const closedStyles: Record<SheetSide, string> = {
  top: "hidden -translate-y-full",
  right: "hidden translate-x-full",
  bottom: "hidden translate-y-full",
  left: "hidden -translate-x-full",
};
const openStyles: Record<SheetSide, string> = {
  top: "translate-y-0 starting:-translate-y-full",
  right: "translate-x-0 starting:translate-x-full",
  bottom: "translate-y-0 starting:translate-y-full",
  left: "translate-x-0 starting:-translate-x-full",
};

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-sheet-content",
  imports: [HugeIcon, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let side = this.side();
    @let floating = this.floating();
    @let showCloseButton = this.showCloseButton();
    @let open = this.open();
    @let duration = this.duration();
    @let ids = this.ids();
    <div
      #content
      [attr.id]="'id' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['id'] : ids?.content"
      role="dialog"
      aria-modal="true"
      [attr.aria-labelledby]="'aria-labelledby' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-labelledby'] : ids?.title"
      [attr.aria-describedby]="'aria-describedby' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-describedby'] : ids?.description"
      tabindex="-1"
      [attr.inert]="'inert' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['inert'] : !open.value ? '' : null"
      data-sheet-content="true"
      [attr.data-side]="'data-side' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-side'] : side"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : open.value ? 'open' : 'closed'"
      class="fixed z-50 gap-4 bg-background p-6 shadow-lg focus:outline-none transition-[translate,display] transition-discrete ease-in-out motion-reduce:transition-none"
      [class]="[floating ? floatingSideStyles[side] : sideStyles[side], open.value ? openStyles[side] : closedStyles[side], this.class()].join(' ')"
      [style]="{ 'transition-duration': duration.value + 'ms', ...this.style() }"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <span tabindex="0" aria-hidden="true" data-focus-guard="true" (focus)="wrapTo('last')"></span>
      <ng-content />
      @if (showCloseButton) {
        <button
          type="button"
          data-sheet-close="true"
          class="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
        >
          <uf-huge-icon [icon]="Cancel01Icon" [class]="'size-4'" />
          <span class="sr-only">Close</span>
        </button>
      }
      <span
        tabindex="0"
        aria-hidden="true"
        data-focus-guard="true"
        (focus)="wrapTo('first')"
      ></span>
    </div>
  `,
})
export default class SheetContent implements OnInit {
  readonly side = input<SheetSide, SheetSide | undefined>("right", {
    transform: (value) => (value === undefined ? "right" : value),
  });
  readonly floating = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly showCloseButton = input<boolean, boolean | undefined>(true, {
    transform: (value) => (value === undefined ? true : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  private readonly content = viewChild<ElementRef<HTMLDivElement>>("content");
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly closed = computed(() => false);
  protected readonly open = computed(() =>
    untracked(
      () =>
        this.injector.get(SheetOpenKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.closed),
    ),
  );
  private readonly standard = computed(() => 500);
  protected readonly duration = computed(() =>
    untracked(
      () =>
        this.injector.get(SheetDurationKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.standard),
    ),
  );
  protected readonly ids = computed(() =>
    untracked(
      () => this.injector.get(SheetIdsKey, null, { optional: true, skipSelf: true }) ?? undefined,
    ),
  );
  protected readonly Cancel01Icon = Cancel01Icon;
  protected readonly closedStyles = closedStyles;
  protected readonly floatingSideStyles = floatingSideStyles;
  protected readonly openStyles = openStyles;
  protected readonly sideStyles = sideStyles;

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.open();
    this.duration();
    this.ids();
  }

  protected wrapTo(edge: "first" | "last") {
    focusEdge(this.content()?.nativeElement ?? null, edge);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=sheet-content.ts.map
