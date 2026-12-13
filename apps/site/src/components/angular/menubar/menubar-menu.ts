import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { Component, ElementRef, InjectionToken, inject, input, viewChild } from "@angular/core";

const idCounter = new InjectionToken<{ next: number }>("idCounter", {
  factory: () => ({ next: 0 }),
});

export const MenubarMenuIdKey = new InjectionToken<string>("astroaccess.menubar.menu-id");

@Component({
  selector: "uf-menubar-menu",
  imports: [ScopeAttributes, Fallthrough],
  providers: [{ provide: MenubarMenuIdKey, useFactory: () => inject(MenubarMenu).id }],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    <div
      class="relative"
      data-menubar-menu="true"
      [attr.data-menu-id]="'data-menu-id' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-menu-id'] : id"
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
export default class MenubarMenu {
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  readonly id = `uf-id-menubar-menu-${inject(idCounter).next++}`;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=menubar-menu.ts.map
