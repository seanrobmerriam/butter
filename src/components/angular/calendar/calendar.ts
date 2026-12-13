import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import {
  type DayState,
  dayClasses,
  dayOf,
  focusDay,
  monthGrid,
  monthOf,
  outsideBounds,
  shiftDate,
  todayISO,
  weekdayIndex,
  weekdays,
} from "./dates";
import {
  Component,
  ElementRef,
  Injector,
  type OnInit,
  afterRenderEffect,
  computed,
  inject,
  input,
  model,
  signal,
  untracked,
  viewChild,
} from "@angular/core";

export interface CalendarProps {
  /** "single" selects one date (`v-model:value`), "range" a pair (`v-model:from`, `v-model:to`). */
  mode?: "single" | "range";
  /** Number of months shown side by side (stacked on small screens) */
  months?: number;
  /** Earliest/latest selectable date, ISO format YYYY-MM-DD */
  min?: string;
  max?: string;
  /** First day of the week: 0 = Sunday, 1 = Monday */
  weekStartsOn?: 0 | 1;
  /** Locale for month and day names. */
  locale?: string;
  /**
   * Form field name. Single mode renders one hidden input; range mode
   * renders `<name>-from` and `<name>-to`.
   */
  name?: string;
}

const navButton =
  "absolute top-3 z-10 inline-flex size-7 items-center justify-center rounded-md border bg-background text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50";

@Component({
  selector: "uf-calendar",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let mode = this.mode();
    @let name = this.name();
    @let value = this.value();
    @let from = this.from();
    @let to = this.to();
    @let count = this.count();
    @let grid = this.grid();
    @let headers = this.headers();
    @let focusTarget = this.focusTarget();
    @let canPrev = this.canPrev();
    @let canNext = this.canNext();
    @let liveLabel = this.liveLabel();
    <div
      #root
      class="relative w-fit rounded-lg border bg-background p-3"
      data-calendar="true"
      [attr.data-mode]="'data-mode' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-mode'] : mode"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <button
        type="button"
        aria-label="Previous month"
        class="left-3"
        [class]="navButton"
        [attr.disabled]="!canPrev ? '' : null"
        (click)="onPreviousMonth()"
      >
        <svg
          class="size-4"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Next month"
        class="right-3"
        [class]="navButton"
        [attr.disabled]="!canNext ? '' : null"
        (click)="onNextMonth()"
      >
        <svg
          class="size-4"
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
      <span class="sr-only" aria-live="polite">{{ liveLabel }}</span>
      <div
        role="presentation"
        class="flex flex-col gap-6 sm:flex-row"
        data-calendar-months="true"
        (click)="onClick($event)"
        (keydown)="onKeydown_1($event)"
      >
        @for (month of grid; track month.key) {
          <div>
            <div
              class="flex h-7 items-center justify-center text-sm font-medium"
            >{{ month.label }}</div>
            <div role="grid" class="mt-3" [attr.aria-label]="month.label">
              <div role="row" class="flex">
                @for (weekday of headers; track weekday.key) {
                  <div
                    role="columnheader"
                    [attr.aria-label]="weekday.long"
                    class="flex size-8 items-center justify-center text-xs font-normal text-muted-foreground"
                  >{{ weekday.short }}</div>
                }
              </div>
              @for (week of month.weeks; track week.key) {
                <div role="row" class="flex">
                  @for (day of week.days; track day.iso) {
                    <button
                      type="button"
                      role="gridcell"
                      [attr.data-calendar-day]="day.iso"
                      [attr.aria-label]="day.label"
                      [attr.aria-selected]="dayState(day.iso).selected ? 'true' : undefined"
                      [attr.disabled]="dayState(day.iso).disabled || (day.outside && count > 1) ? '' : null"
                      [attr.tabindex]="day.iso === focusTarget && !(day.outside && count > 1) ? 0 : -1"
                      [class]="dayClasses(dayState(day.iso), day.outside, count > 1)"
                    >{{ day.day }}</button>
                  }
                </div>
              }
            </div>
          </div>
        }
      </div>
      @if (name && mode === "single") {
        <input type="hidden" [attr.name]="name" [attr.value]="value" data-calendar-input="true" />
      }
      @if (name && mode === "range") {
        <input
          type="hidden"
          [attr.name]="name + '-from'"
          [attr.value]="from"
          data-calendar-input-from="true"
        />
      }
      @if (name && mode === "range") {
        <input
          type="hidden"
          [attr.name]="name + '-to'"
          [attr.value]="to"
          data-calendar-input-to="true"
        />
      }
    </div>
  `,
})
export default class Calendar implements OnInit {
  readonly mode = input<"single" | "range", "single" | "range" | undefined>("single", {
    transform: (value) => (value === undefined ? "single" : value),
  });
  readonly months = input<number, number | undefined>(1, {
    transform: (value) => (value === undefined ? 1 : value),
  });
  readonly min = input<string>();
  readonly max = input<string>();
  readonly weekStartsOn = input<0 | 1, 0 | 1 | undefined>(1, {
    transform: (value) => (value === undefined ? 1 : value),
  });
  readonly locale = input<string, string | undefined>("en-US", {
    transform: (value) => (value === undefined ? "en-US" : value),
  });
  readonly name = input<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly value = model<string>("");
  readonly from = model<string>("");
  readonly to = model<string>("");
  private readonly root = viewChild<ElementRef<HTMLDivElement>>("root");
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly today = signal(todayISO());
  private readonly anchor = computed(
    () => (this.mode() === "range" ? this.from() : this.value()) || this.today(),
  );
  private readonly viewMonth = signal("");
  private readonly focused = signal("");
  private readonly moved = signal(false);
  private readonly firstMonth = computed(() => this.viewMonth() || monthOf(this.anchor()));
  protected readonly count = computed(() => Math.max(1, this.months()));
  protected readonly grid = computed(() =>
    Array.from({ length: this.count() }, (_, offset) =>
      monthGrid(monthOf(this.firstMonth(), offset), this.weekStartsOn(), this.locale()),
    ),
  );
  protected readonly headers = computed(() => weekdays(this.weekStartsOn(), this.locale()));
  protected readonly focusTarget = computed(() => this.focused() || this.anchor());
  protected readonly canPrev = computed(
    () => !(this.min() && shiftDate(this.firstMonth(), -1) < this.min()!),
  );
  protected readonly canNext = computed(
    () => !(this.max() && monthOf(this.firstMonth(), this.count()) > this.max()!),
  );
  protected readonly liveLabel = computed(() =>
    this.grid()
      .map((month) => month.label)
      .join(" – "),
  );
  protected readonly dayClasses = dayClasses;
  protected readonly navButton = navButton;

  ngOnInit(): void {
    const currentFocused = computed(() => this.focused());
    let lastFocused = currentFocused();
    afterRenderEffect(
      () => {
        const iso = currentFocused();
        if (Object.is(iso, lastFocused)) return;
        lastFocused = iso;
        untracked(() => {
          if (this.moved()) focusDay(this.root()?.nativeElement ?? null, iso);
          this.moved.set(false);
        });
      },
      { injector: this.injector },
    );
  }

  protected dayState(iso: string): DayState {
    const start = this.mode() === "range" ? this.from() === iso : this.value() === iso;
    const end = this.mode() === "range" && this.to() !== "" && this.to() === iso;
    const inRange =
      this.mode() === "range" &&
      this.from() !== "" &&
      this.to() !== "" &&
      iso > this.from() &&
      iso < this.to();
    return {
      selected: start || end || inRange,
      start,
      end,
      inRange,
      today: iso === this.today(),
      disabled: outsideBounds(iso, this.min(), this.max()),
      joinRight: this.mode() === "range" && start && this.to() !== "" && this.to() !== iso,
      joinLeft: this.mode() === "range" && end && this.from() !== iso,
    };
  }

  private select(iso: string) {
    if (outsideBounds(iso, this.min(), this.max())) return;
    if (this.mode() === "single") this.value.set(this.value() === iso ? "" : iso);
    else if (!this.from() || this.to() || iso < this.from()) {
      this.from.set(iso);
      this.to.set("");
    } else {
      this.to.set(iso);
    }
    this.focused.set(iso);
  }

  protected onClick(event: MouseEvent) {
    const iso = dayOf(event.target);
    if (iso === null) return;
    // Picking a day of the next or previous month moves the view to it.
    if (this.count() === 1 && monthOf(iso) !== this.firstMonth()) this.viewMonth.set(monthOf(iso));
    this.select(iso);
  }

  private moveFocus(days: number, monthsBy = 0) {
    const next = shiftDate(this.focusTarget(), days, monthsBy);
    if (outsideBounds(next, this.min(), this.max())) return;
    // Shift the view only when focus leaves the visible months
    if (next < this.firstMonth()) this.viewMonth.set(monthOf(next));
    else if (next >= monthOf(this.firstMonth(), this.count()))
      this.viewMonth.set(monthOf(next, -(this.count() - 1)));
    this.moved.set(true);
    this.focused.set(next);
  }

  private onKeydown(key: string) {
    const offset = weekdayIndex(this.focusTarget(), this.weekStartsOn());
    if (key === "ArrowLeft") this.moveFocus(-1);
    else if (key === "ArrowRight") this.moveFocus(1);
    else if (key === "ArrowUp") this.moveFocus(-7);
    else if (key === "ArrowDown") this.moveFocus(7);
    else if (key === "PageUp") this.moveFocus(0, -1);
    else if (key === "PageDown") this.moveFocus(0, 1);
    else if (key === "Home") this.moveFocus(-offset);
    else if (key === "End") this.moveFocus(6 - offset);
    else if (key === "Enter" || key === " ") this.select(this.focusTarget());
  }

  protected onPreviousMonth() {
    this.viewMonth.set(monthOf(this.firstMonth(), -1));
  }

  protected onNextMonth() {
    this.viewMonth.set(monthOf(this.firstMonth(), 1));
  }

  protected onKeydown_1(event: KeyboardEvent) {
    if (
      [
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "PageUp",
        "PageDown",
        "Home",
        "End",
        "Enter",
        " ",
      ].includes(event.key)
    )
      event.preventDefault();
    this.onKeydown(event.key);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=calendar.ts.map
