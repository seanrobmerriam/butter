import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import HugeIcon from "../icon/huge-icon";
import { Cancel01Icon } from "../icon/icons";
import { focusEdge } from "../lib/dom";
import { DialogIdsKey, DialogOpenKey } from "./dialog";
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

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-dialog-content",
  imports: [HugeIcon, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let open = this.open();
    @let ids = this.ids();
    <div
      #content
      [attr.id]="'id' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['id'] : ids?.content"
      role="dialog"
      aria-modal="true"
      [attr.aria-labelledby]="'aria-labelledby' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-labelledby'] : ids?.title"
      [attr.aria-describedby]="'aria-describedby' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-describedby'] : ids?.description"
      tabindex="-1"
      data-dialog-content="true"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : open.value ? 'open' : 'closed'"
      class="fixed left-[50%] top-[50%] z-50 w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 sm:rounded-lg focus:outline-none"
      [class]="[open.value ? 'grid' : 'hidden', this.class()].join(' ')"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <span tabindex="0" aria-hidden="true" data-focus-guard="true" (focus)="wrapTo('last')"></span>
      <ng-content />
      <button
        type="button"
        data-dialog-close="true"
        class="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
      >
        <uf-huge-icon [icon]="Cancel01Icon" [size]="16" />
        <span class="sr-only">Close</span>
      </button>
      <span
        tabindex="0"
        aria-hidden="true"
        data-focus-guard="true"
        (focus)="wrapTo('first')"
      ></span>
    </div>
  `,
})
export default class DialogContent implements OnInit {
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
        this.injector.get(DialogOpenKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.closed),
    ),
  );
  protected readonly ids = computed(() =>
    untracked(
      () => this.injector.get(DialogIdsKey, null, { optional: true, skipSelf: true }) ?? undefined,
    ),
  );
  protected readonly Cancel01Icon = Cancel01Icon;

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.open();
    this.ids();
  }

  protected wrapTo(edge: "first" | "last") {
    focusEdge(this.content()?.nativeElement ?? null, edge);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=dialog-content.ts.map
