import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { NgTemplateOutlet } from "@angular/common";
import { Component, ElementRef, inject, input, viewChild } from "@angular/core";

export interface SidebarMenuButtonProps {
  /** Renders the button as a link. */
  href?: string;
  isActive?: boolean;
  type?: "button" | "submit" | "reset";
}

@Component({
  selector: "uf-sidebar-menu-button",
  imports: [NgTemplateOutlet, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let href = this.href();
    @let isActive = this.isActive();
    @let type = this.type();
    <ng-template #defaultSlot>
      <ng-content />
    </ng-template>
    @switch (href ? "a" : "button") {
      @case ("a") {
        <a
          [attr.href]="'href' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['href'] : href"
          [attr.type]="'type' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['type'] : href ? undefined : type"
          class="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring [&amp;_svg]:size-4 [&amp;_svg]:shrink-0"
          [class]="[isActive ? 'bg-sidebar-accent text-sidebar-accent-foreground' : null, this.class()].join(' ')"
          data-sidebar-menu-button="true"
          [attr.data-active]="'data-active' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-active'] : isActive ? 'true' : undefined"
          [attr.aria-current]="'aria-current' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-current'] : isActive && href ? 'page' : undefined"
          [style]="this.style()"
          [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
          [ufScope]="this.host"
          #ufElement
        >
          <ng-container [ngTemplateOutlet]="defaultSlot" />
        </a>
      } @case ("button") {
        <button
          [attr.type]="'type' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['type'] : href ? undefined : type"
          class="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm font-medium outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring [&amp;_svg]:size-4 [&amp;_svg]:shrink-0"
          [class]="[isActive ? 'bg-sidebar-accent text-sidebar-accent-foreground' : null, this.class()].join(' ')"
          data-sidebar-menu-button="true"
          [attr.data-active]="'data-active' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-active'] : isActive ? 'true' : undefined"
          [attr.aria-current]="'aria-current' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-current'] : isActive && href ? 'page' : undefined"
          [style]="this.style()"
          [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
          [ufScope]="this.host"
          #ufElement
        >
          <ng-container [ngTemplateOutlet]="defaultSlot" />
        </button>
      }
    }
  `,
})
export default class SidebarMenuButton {
  readonly href = input<string>();
  readonly isActive = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly type = input<"button" | "submit" | "reset", "button" | "submit" | "reset" | undefined>(
    "button",
    { transform: (value) => (value === undefined ? "button" : value) },
  );
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLAnchorElement | HTMLButtonElement>>("ufElement");
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=sidebar-menu-button.ts.map
