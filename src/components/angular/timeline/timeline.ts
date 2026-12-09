import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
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

export interface TimelineItemData {
  title: string;
  /** The time as shown. */
  time?: string;
  /** The time as an ISO string, for the <time> element. */
  datetime?: string;
  description?: string;
  /** Marks the current step — fills the dot with the primary color */
  active?: boolean;
}

export interface TimelineProps {
  items: TimelineItemData[];
}

/** What a template of `Timeline`'s `item` slot reads: the slot's props. */
export type TimelineItemContext = { item: TimelineItemData; index: number };

/** A template of `Timeline`'s `item` slot, its `let-` variables typed (ADR-0056). */
@Directive({ selector: "ng-template[ufTimelineItem]" })
export class TimelineItem {
  static ngTemplateContextGuard(
    _directive: TimelineItem,
    _context: unknown,
  ): _context is TimelineItemContext & { $implicit: TimelineItemContext } {
    return true;
  }
}

@Component({
  selector: "uf-timeline",
  imports: [NgTemplateOutlet, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let items = this.items();
    <ol
      class="flex flex-col"
      data-timeline="true"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      @for (item of items; track index; let index = $index) {
        <li
          class="relative flex gap-4 pb-8 last:pb-0 before:absolute before:left-[5px] before:top-4 before:h-full before:w-px before:bg-border last:before:hidden"
          data-timeline-item="true"
          [attr.data-active]="item.active ? '' : undefined"
        >
          <span
            class="relative mt-1.5 size-[11px] shrink-0 rounded-full border-2"
            [class]="item.active ? 'border-primary bg-primary' : 'border-border bg-background'"
            aria-hidden="true"
          ></span>
          <div class="flex min-w-0 flex-col gap-1">
            @if (this.itemTemplate(); as template) {
              <ng-container
                [ngTemplateOutlet]="template"
                [ngTemplateOutletContext]="{ $implicit: { item: item, index: index }, item: item, index: index }"
              />
            } @else {
              @if (item.time) {
                <time
                  class="text-xs text-muted-foreground"
                  [attr.datetime]="item.datetime"
                  data-timeline-time="true"
                >{{ item.time }}</time>
              }
              <h3
                class="text-sm font-medium leading-snug"
                data-timeline-title="true"
              >{{ item.title }}</h3>
              @if (item.description) {
                <p
                  class="text-sm text-muted-foreground"
                  data-timeline-description="true"
                >{{ item.description }}</p>
              }
            }
          </div>
        </li>
      }
    </ol>
    <ng-content select="[ufTimelineItem]" />
  `,
})
export default class Timeline {
  readonly items = input.required<TimelineItemData[]>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  protected readonly itemTemplate = contentChild(TimelineItem, { read: TemplateRef });
  readonly ufElement = viewChild<ElementRef<HTMLOListElement>>("ufElement");
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=timeline.ts.map
