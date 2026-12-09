import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { focusEdge } from "../lib/dom";
import { AlertDialogIdsKey, AlertDialogOpenKey } from "./alert-dialog";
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
  selector: "uf-alert-dialog-content",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let open = this.open();
    @let ids = this.ids();
    <div
      #content
      [attr.id]="'id' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['id'] : ids?.content"
      role="alertdialog"
      aria-modal="true"
      [attr.aria-labelledby]="'aria-labelledby' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-labelledby'] : ids?.title"
      [attr.aria-describedby]="'aria-describedby' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-describedby'] : ids?.description"
      tabindex="-1"
      data-alert-dialog-content="true"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : open.value ? 'open' : 'closed'"
      class="fixed left-1/2 top-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 border bg-background shadow-lg rounded-lg text-balance focus:outline-none"
      [class]="[open.value ? 'grid' : 'hidden', this.class()].join(' ')"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <span tabindex="0" aria-hidden="true" data-focus-guard="true" (focus)="wrapTo('last')"></span>
      <ng-content />
      <span
        tabindex="0"
        aria-hidden="true"
        data-focus-guard="true"
        (focus)="wrapTo('first')"
      ></span>
    </div>
  `,
})
export default class AlertDialogContent implements OnInit {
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
        this.injector.get(AlertDialogOpenKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.closed),
    ),
  );
  protected readonly ids = computed(() =>
    untracked(
      () =>
        this.injector.get(AlertDialogIdsKey, null, { optional: true, skipSelf: true }) ?? undefined,
    ),
  );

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
//# sourceMappingURL=alert-dialog-content.ts.map
