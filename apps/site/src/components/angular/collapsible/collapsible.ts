import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { ownTarget } from "../lib/dom";
import {
  Component,
  ElementRef,
  InjectionToken,
  computed,
  inject,
  input,
  model,
  viewChild,
} from "@angular/core";

const scope = "[data-collapsible]";

const idCounter = new InjectionToken<{ next: number }>("idCounter", {
  factory: () => ({ next: 0 }),
});

export const CollapsibleOpenKey = new InjectionToken<{ readonly value: boolean }>(
  "astroaccess.collapsible.open",
);

export const CollapsibleContentIdKey = new InjectionToken<string>(
  "astroaccess.collapsible.content-id",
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
  selector: "uf-collapsible",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    { provide: CollapsibleOpenKey, useFactory: () => refObject(inject(Collapsible).isOpen) },
    { provide: CollapsibleContentIdKey, useFactory: () => `${inject(Collapsible).id}-content` },
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let isOpen = this.isOpen();
    <div
      role="presentation"
      class="w-full"
      data-collapsible="true"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : isOpen ? 'open' : 'closed'"
      (click)="onClick($event)"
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
export default class Collapsible {
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly open = model<boolean>(false);
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  readonly id = `uf-id-collapsible-${inject(idCounter).next++}`;
  readonly isOpen = computed(() => this.open());

  protected onClick(event: MouseEvent) {
    if (ownTarget(event.target, event.currentTarget, "[data-collapsible-trigger]", scope))
      this.open.set(!this.open());
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=collapsible.ts.map
