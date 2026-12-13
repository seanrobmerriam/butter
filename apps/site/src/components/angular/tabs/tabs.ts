import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { ownTarget } from "../lib/dom";
import { readSearchParam, writeSearchParam } from "./url";
import {
  Component,
  ElementRef,
  InjectionToken,
  Injector,
  type OnInit,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  model,
  untracked,
  viewChild,
} from "@angular/core";

export type TabsOrientation = "horizontal" | "vertical";

export interface TabsContext {
  /** Prefix of the trigger and panel ids, which add the tab's value. */
  idBase: string;
  orientation: TabsOrientation;
}

export interface TabsProps {
  /** The tab selected at first, when `v-model:value` isn't bound. */
  defaultValue?: string;
  orientation?: TabsOrientation;
  /**
   * Sync the active tab with a URL search param of this name, so the
   * selected tab survives reloads and can be shared as a link.
   */
  syncKey?: string;
}

const scope = "[data-tabs]";

const idCounter = new InjectionToken<{ next: number }>("idCounter", {
  factory: () => ({ next: 0 }),
});

export const TabsValueKey = new InjectionToken<{ readonly value: string }>(
  "astroaccess.tabs.value",
);

export const TabsContextKey = new InjectionToken<{ readonly value: TabsContext | undefined }>(
  "astroaccess.tabs.context",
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
  selector: "uf-tabs",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    { provide: TabsValueKey, useFactory: () => refObject(inject(Tabs).selected) },
    { provide: TabsContextKey, useFactory: () => refObject(inject(Tabs).context) },
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let orientation = this.orientation();
    <div
      role="presentation"
      class="w-full"
      [class]="[orientation === 'vertical' ? 'grid grid-cols-1 lg:grid-cols-2 gap-4' : null, this.class()].join(' ')"
      data-tabs="true"
      [attr.data-orientation]="'data-orientation' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-orientation'] : orientation"
      (click)="onClick($event)"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </div>
  `,
})
export default class Tabs implements OnInit {
  readonly defaultValue = input<string, string | undefined>("", {
    transform: (value) => (value === undefined ? "" : value),
  });
  readonly orientation = input<TabsOrientation, TabsOrientation | undefined>("horizontal", {
    transform: (value) => (value === undefined ? "horizontal" : value),
  });
  readonly syncKey = input<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly value = model<string>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly id = `uf-id-tabs-${inject(idCounter).next++}`;
  readonly selected = computed(() => this.value() ?? this.defaultValue());
  readonly context = computed((): TabsContext | undefined => ({
    idBase: this.id,
    orientation: this.orientation(),
  }));

  constructor() {
    afterNextRender(() => {
      const fromUrl = this.syncKey() ? readSearchParam(this.syncKey()!) : null;
      if (fromUrl) this.value.set(fromUrl);
    });
  }

  ngOnInit(): void {
    let lastSelected = this.selected();
    effect(
      () => {
        const next = this.selected();
        if (Object.is(next, lastSelected)) return;
        lastSelected = next;
        untracked(() => {
          if (this.syncKey()) writeSearchParam(this.syncKey()!, next);
        });
      },
      { injector: this.injector },
    );
  }

  protected onClick(event: MouseEvent) {
    const trigger = ownTarget(event.target, event.currentTarget, "[data-tabs-trigger]", scope);
    const next = trigger?.dataset["value"];
    if (next !== undefined && !trigger?.hasAttribute("disabled")) this.value.set(next);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=tabs.ts.map
