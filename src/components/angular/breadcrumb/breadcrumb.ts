import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import HugeIcon from "../icon/huge-icon";
import { ArrowRight01Icon } from "../icon/icons";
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

export interface BreadcrumbItemData {
  label: string;
  /** Links the item; the last item is the current page and never links. */
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItemData[];
}

/** What a template of `Breadcrumb`'s `item` slot reads: the slot's props. */
export type BreadcrumbItemContext = { item: BreadcrumbItemData; index: number; current: boolean };

/** A template of `Breadcrumb`'s `item` slot, its `let-` variables typed (ADR-0056). */
@Directive({ selector: "ng-template[ufBreadcrumbItem]" })
export class BreadcrumbItem {
  static ngTemplateContextGuard(
    _directive: BreadcrumbItem,
    _context: unknown,
  ): _context is BreadcrumbItemContext & { $implicit: BreadcrumbItemContext } {
    return true;
  }
}

/** A template of `Breadcrumb`'s `separator` slot, which takes no `let-` variable (ADR-0056). */
@Directive({ selector: "ng-template[ufBreadcrumbSeparator]" })
export class BreadcrumbSeparator {
  static ngTemplateContextGuard(
    _directive: BreadcrumbSeparator,
    _context: unknown,
  ): _context is Record<never, never> {
    return true;
  }
}

@Component({
  selector: "uf-breadcrumb",
  imports: [HugeIcon, NgTemplateOutlet, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let items = this.items();
    <nav
      aria-label="breadcrumb"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ol
        class="flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground sm:gap-2.5"
      >
        @for (item of items; track index; let index = $index) {
          <li class="inline-flex items-center gap-1.5">
            @if (index > 0) {
              <span role="presentation" aria-hidden="true" class="[&amp;>svg]:size-3.5">
                @if (this.separatorTemplate(); as template) {
                  <ng-container [ngTemplateOutlet]="template" />
                } @else {
                  <uf-huge-icon [icon]="ArrowRight01Icon" />
                }
              </span>
            }
            @if (this.itemTemplate(); as template) {
              <ng-container
                [ngTemplateOutlet]="template"
                [ngTemplateOutletContext]="{ $implicit: { item: item, index: index, current: index === items.length - 1 }, item: item, index: index, current: index === items.length - 1 }"
              />
            } @else {
              @if (index === items.length - 1) {
                <span
                  role="link"
                  aria-disabled="true"
                  aria-current="page"
                  class="font-normal text-foreground"
                >{{ item.label }}</span>
              } @else if (item.href) {
                <a
                  [attr.href]="item.href"
                  class="transition-colors hover:text-foreground"
                >{{ item.label }}</a>
              } @else {
                <span>{{ item.label }}</span>
              }
            }
          </li>
        }
      </ol>
    </nav>
    <ng-content select="[ufBreadcrumbItem]" />
    <ng-content select="[ufBreadcrumbSeparator]" />
  `,
})
export default class Breadcrumb {
  readonly items = input.required<BreadcrumbItemData[]>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  protected readonly itemTemplate = contentChild(BreadcrumbItem, { read: TemplateRef });
  protected readonly separatorTemplate = contentChild(BreadcrumbSeparator, { read: TemplateRef });
  readonly ufElement = viewChild<ElementRef<HTMLElement>>("ufElement");
  protected readonly ArrowRight01Icon = ArrowRight01Icon;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=breadcrumb.ts.map
