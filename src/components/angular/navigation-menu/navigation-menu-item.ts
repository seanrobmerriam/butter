import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { Component, ElementRef, InjectionToken, inject, input, viewChild } from "@angular/core";

const idCounter = new InjectionToken<{ next: number }>("idCounter", {
  factory: () => ({ next: 0 }),
});

export const NavigationMenuItemIdKey = new InjectionToken<string>(
  "astroaccess.navigation-menu.item-id",
);

@Component({
  selector: "uf-navigation-menu-item",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    { provide: NavigationMenuItemIdKey, useFactory: () => inject(NavigationMenuItem).id },
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    <div
      class="relative"
      data-navigation-menu-item="true"
      [attr.data-item-id]="'data-item-id' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-item-id'] : id"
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
export default class NavigationMenuItem {
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  readonly id = `uf-id-navigation-menu-item-${inject(idCounter).next++}`;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=navigation-menu-item.ts.map
