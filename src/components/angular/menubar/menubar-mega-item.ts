import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { clickTarget } from "../lib/dom";
import { NgTemplateOutlet } from "@angular/common";
import {
  Component,
  Directive,
  ElementRef,
  TemplateRef,
  contentChild,
  inject,
  input,
  viewChild,
} from "@angular/core";

export interface MenubarMegaItemProps {
  title: string;
  description?: string;
  /** Links the item, unless it's disabled. */
  href?: string;
  disabled?: boolean;
  variant?: "default" | "simple";
}

/** A template of `MenubarMegaItem`'s `leftIcon` slot, which takes no `let-` variable (ADR-0056). */
@Directive({ selector: "ng-template[ufMenubarMegaItemLeftIcon]" })
export class MenubarMegaItemLeftIcon {
  static ngTemplateContextGuard(
    _directive: MenubarMegaItemLeftIcon,
    _context: unknown,
  ): _context is Record<never, never> {
    return true;
  }
}

@Component({
  selector: "uf-menubar-mega-item",
  imports: [NgTemplateOutlet, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let title = this.title();
    @let description = this.description();
    @let href = this.href();
    @let disabled = this.disabled();
    @let variant = this.variant();
    <ng-template #defaultSlot>
      <ng-content />
    </ng-template>
    @switch (href && !disabled ? "a" : "div") {
      @case ("a") {
        <a
          [attr.href]="'href' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['href'] : href && !disabled ? href : undefined"
          role="menuitem"
          tabindex="-1"
          data-menu-item="true"
          data-menu-mega-item="true"
          [attr.data-disabled]="'data-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-disabled'] : disabled ? '' : undefined"
          class="focus:bg-accent focus:text-accent-foreground hover:bg-accent/50 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0"
          [class]="[variant === 'simple'
            ? 'flex min-w-0 cursor-pointer select-none items-center gap-2.5 rounded-sm px-2 py-1.5 text-left outline-none transition-colors'
            : 'flex min-w-0 cursor-pointer select-none flex-col gap-1 rounded-sm px-2 py-1.5 text-left outline-none transition-colors', this.class()].join(' ')"
          (keydown)="onKeydown($event)"
          [style]="this.style()"
          [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
          [ufScope]="this.host"
          #ufElement
        >
          @if (this.leftIconTemplate()) {
            <span
              class="inline-flex items-center justify-center text-foreground size-4 [&amp;_svg]:size-4"
              [class]="variant === 'simple' ? null : 'mb-1'"
            >
              @if (this.leftIconTemplate(); as template) {
                <ng-container [ngTemplateOutlet]="template" />
              }
            </span>
          }
          <span class="min-w-0" [class]="variant === 'simple' ? 'flex-1' : null">
            <span class="block font-medium leading-none text-sm">{{ title }}</span>
            @if (description) {
              <span
                class="mt-1 block text-sm leading-[1.45] text-muted-foreground"
              >{{ description }}</span>
            }
          </span>
          <ng-container [ngTemplateOutlet]="defaultSlot" />
        </a>
      } @case ("div") {
        <div
          role="menuitem"
          tabindex="-1"
          data-menu-item="true"
          data-menu-mega-item="true"
          [attr.data-disabled]="'data-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-disabled'] : disabled ? '' : undefined"
          class="focus:bg-accent focus:text-accent-foreground hover:bg-accent/50 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:shrink-0"
          [class]="[variant === 'simple'
            ? 'flex min-w-0 cursor-pointer select-none items-center gap-2.5 rounded-sm px-2 py-1.5 text-left outline-none transition-colors'
            : 'flex min-w-0 cursor-pointer select-none flex-col gap-1 rounded-sm px-2 py-1.5 text-left outline-none transition-colors', this.class()].join(' ')"
          (keydown)="onKeydown($event)"
          [style]="this.style()"
          [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
          [ufScope]="this.host"
          #ufElement
        >
          @if (this.leftIconTemplate()) {
            <span
              class="inline-flex items-center justify-center text-foreground size-4 [&amp;_svg]:size-4"
              [class]="variant === 'simple' ? null : 'mb-1'"
            >
              @if (this.leftIconTemplate(); as template) {
                <ng-container [ngTemplateOutlet]="template" />
              }
            </span>
          }
          <span class="min-w-0" [class]="variant === 'simple' ? 'flex-1' : null">
            <span class="block font-medium leading-none text-sm">{{ title }}</span>
            @if (description) {
              <span
                class="mt-1 block text-sm leading-[1.45] text-muted-foreground"
              >{{ description }}</span>
            }
          </span>
          <ng-container [ngTemplateOutlet]="defaultSlot" />
        </div>
      }
    }
    <ng-content select="[ufMenubarMegaItemLeftIcon]" />
  `,
})
export default class MenubarMegaItem {
  readonly title = input.required<string>();
  readonly description = input<string>();
  readonly href = input<string>();
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly variant = input<"default" | "simple", "default" | "simple" | undefined>("default", {
    transform: (value) => (value === undefined ? "default" : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  protected readonly leftIconTemplate = contentChild(MenubarMegaItemLeftIcon, {
    read: TemplateRef,
  });
  readonly ufElement = viewChild<ElementRef<HTMLAnchorElement | HTMLDivElement>>("ufElement");

  protected onKeydown(event: KeyboardEvent) {
    if (event.key === "Enter" || event.key === " ") event.preventDefault();
    if (event.key === "Enter" || event.key === " ") clickTarget(event.currentTarget);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=menubar-mega-item.ts.map
