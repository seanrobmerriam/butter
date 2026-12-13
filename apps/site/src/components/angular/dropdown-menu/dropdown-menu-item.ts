import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { destructiveItem, itemBase } from "../lib/menu-styles";
import { NgTemplateOutlet } from "@angular/common";
import { Component, ElementRef, inject, input, viewChild } from "@angular/core";

export interface DropdownMenuItemProps {
  /** Renders the item as a link. */
  href?: string;
  disabled?: boolean;
  destructive?: boolean;
  /** Indents the item to line up with checkbox and radio items. */
  inset?: boolean;
}

@Component({
  selector: "uf-dropdown-menu-item",
  imports: [NgTemplateOutlet, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let href = this.href();
    @let disabled = this.disabled();
    @let destructive = this.destructive();
    @let inset = this.inset();
    <ng-template #defaultSlot>
      <ng-content />
    </ng-template>
    @switch (href ? "a" : "button") {
      @case ("a") {
        <a
          [attr.href]="'href' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['href'] : href"
          [attr.type]="'type' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['type'] : href ? undefined : 'button'"
          [attr.aria-disabled]="'aria-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-disabled'] : href && disabled ? 'true' : undefined"
          role="menuitem"
          tabindex="-1"
          data-menu-item="true"
          [attr.data-disabled]="'data-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-disabled'] : disabled ? '' : undefined"
          [class]="[itemBase, destructive ? destructiveItem : null, inset ? 'pl-8' : null, this.class()].join(' ')"
          [style]="this.style()"
          [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
          [ufScope]="this.host"
          #ufElement
        >
          <ng-container [ngTemplateOutlet]="defaultSlot" />
        </a>
      } @case ("button") {
        <button
          [attr.type]="'type' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['type'] : href ? undefined : 'button'"
          [attr.disabled]="'disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['disabled'] : (href ? undefined : disabled) ? '' : null"
          [attr.aria-disabled]="'aria-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-disabled'] : href && disabled ? 'true' : undefined"
          role="menuitem"
          tabindex="-1"
          data-menu-item="true"
          [attr.data-disabled]="'data-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-disabled'] : disabled ? '' : undefined"
          [class]="[itemBase, destructive ? destructiveItem : null, inset ? 'pl-8' : null, this.class()].join(' ')"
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
export default class DropdownMenuItem {
  readonly href = input<string>();
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly destructive = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly inset = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLAnchorElement | HTMLButtonElement>>("ufElement");
  protected readonly destructiveItem = destructiveItem;
  protected readonly itemBase = itemBase;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=dropdown-menu-item.ts.map
