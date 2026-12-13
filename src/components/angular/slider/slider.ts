import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import {
  capturePointer,
  closestIndex,
  keyValue,
  percentOf,
  pointerPercent,
  valueAt,
} from "./track";
import {
  Component,
  ElementRef,
  computed,
  inject,
  input,
  model,
  signal,
  viewChild,
} from "@angular/core";

export interface SliderProps {
  /** The values at first, when `v-model:value` isn't bound: one for a slider, two for a range. */
  defaultValue?: number[];
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  orientation?: "horizontal" | "vertical";
  /** Submits each value under this name with a form. */
  name?: string;
}

@Component({
  selector: "uf-slider",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let min = this.min();
    @let max = this.max();
    @let disabled = this.disabled();
    @let orientation = this.orientation();
    @let name = this.name();
    @let values = this.values();
    @let vertical = this.vertical();
    @let range = this.range();
    <div
      data-slider="true"
      [attr.data-orientation]="'data-orientation' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-orientation'] : orientation"
      [attr.data-disabled]="'data-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-disabled'] : disabled ? 'true' : undefined"
      class="relative flex touch-none select-none justify-center"
      [class]="[vertical ? 'h-full min-h-32 w-5' : 'w-full h-5 items-center', disabled ? 'opacity-50 pointer-events-none' : null, this.class()].join(' ')"
      role="group"
      [attr.aria-disabled]="'aria-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-disabled'] : disabled ? 'true' : 'false'"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <div
        #track
        role="presentation"
        class="relative overflow-hidden rounded-full bg-secondary cursor-pointer"
        [class]="vertical ? 'w-1 h-full' : 'h-1 w-full'"
        data-slider-track="true"
        (pointerdown)="onTrackDown($event.clientX, $event.clientY)"
      >
        <div
          data-slider-range="true"
          class="absolute bg-primary"
          [class]="vertical ? 'w-full' : 'h-full'"
          [style]="vertical
            ? { bottom: range.start + '%', height: range.size + '%' }
            : { left: range.start + '%', width: range.size + '%' }"
        ></div>
      </div>
      <div role="presentation" class="contents" (keydown)="onKeydown($event)">
        @for (thumb of values; track index; let index = $index) {
          <div
            data-slider-thumb="true"
            [attr.data-index]="index"
            class="absolute z-[1] block size-3.5 rounded-full border-2 border-primary bg-background ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-grab active:cursor-grabbing"
            [class]="vertical ? 'left-1/2 -translate-x-1/2 translate-y-1/2' : 'top-1/2 -translate-x-1/2 -translate-y-1/2'"
            [style]="vertical ? { bottom: percentOf(thumb, min, max) + '%' } : { left: percentOf(thumb, min, max) + '%' }"
            role="slider"
            [attr.aria-valuemin]="min"
            [attr.aria-valuemax]="max"
            [attr.aria-valuenow]="thumb"
            [attr.aria-orientation]="orientation"
            [attr.aria-label]="values.length > 1 ? 'Value ' + (index + 1) : 'Value'"
            [attr.tabindex]="disabled ? -1 : 0"
            (pointerdown)="onThumbDown(index, $event.currentTarget, $event.pointerId)"
            (pointermove)="onThumbMove($event.clientX, $event.clientY)"
            (pointerup)="onPointerup()"
            (pointercancel)="onPointercancel()"
          ></div>
        }
      </div>
      @if (name) {
        @for (thumb of values; track index; let index = $index) {
          <input type="hidden" [attr.name]="name" [attr.value]="String(thumb)" />
        }
      }
    </div>
  `,
})
export default class Slider {
  readonly defaultValue = input<number[], number[] | undefined>([0], {
    transform: (value) => (value === undefined ? [0] : value),
  });
  readonly min = input<number, number | undefined>(0, {
    transform: (value) => (value === undefined ? 0 : value),
  });
  readonly max = input<number, number | undefined>(100, {
    transform: (value) => (value === undefined ? 100 : value),
  });
  readonly step = input<number, number | undefined>(1, {
    transform: (value) => (value === undefined ? 1 : value),
  });
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly orientation = input<"horizontal" | "vertical", "horizontal" | "vertical" | undefined>(
    "horizontal",
    { transform: (value) => (value === undefined ? "horizontal" : value) },
  );
  readonly name = input<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly value = model<number[]>();
  private readonly track = viewChild<ElementRef<HTMLDivElement>>("track");
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly dragging = signal<number | null>(null);
  protected readonly values = computed(() => this.value() ?? this.defaultValue());
  protected readonly vertical = computed(() => this.orientation() === "vertical");
  protected readonly range = computed(() => {
    const list = this.values();
    if (list.length === 1)
      return { start: 0, size: percentOf(list[0] ?? this.min(), this.min(), this.max()) };
    const sorted = [...list].sort((a, b) => a - b);
    const start = percentOf(sorted[0] ?? this.min(), this.min(), this.max());
    return {
      start,
      size: percentOf(sorted[sorted.length - 1] ?? this.min(), this.min(), this.max()) - start,
    };
  });
  protected readonly String = String;
  protected readonly percentOf = percentOf;

  private setValue(index: number, next: number) {
    this.value.set(this.values().map((current, i) => (i === index ? next : current)));
  }

  protected onTrackDown(clientX: number, clientY: number) {
    const next = valueAt(
      pointerPercent(this.track()?.nativeElement ?? null, clientX, clientY, this.vertical()),
      this.min(),
      this.max(),
      this.step(),
    );
    this.setValue(closestIndex(this.values(), next), next);
  }

  protected onThumbDown(index: number, target: EventTarget | null, pointerId: number) {
    this.dragging.set(index);
    capturePointer(target, pointerId);
  }

  protected onThumbMove(clientX: number, clientY: number) {
    const index = this.dragging();
    if (index === null) return;
    this.setValue(
      index,
      valueAt(
        pointerPercent(this.track()?.nativeElement ?? null, clientX, clientY, this.vertical()),
        this.min(),
        this.max(),
        this.step(),
      ),
    );
  }

  private onThumbKey(target: EventTarget | null, key: string) {
    const index = target instanceof HTMLElement ? Number(target.dataset["index"] ?? "-1") : -1;
    if (index < 0) return;
    const next = keyValue(
      key,
      this.values()[index] ?? this.min(),
      this.min(),
      this.max(),
      this.step(),
    );
    if (next !== null) this.setValue(index, next);
  }

  protected onKeydown(event: KeyboardEvent) {
    if (["ArrowRight", "ArrowUp", "ArrowLeft", "ArrowDown", "Home", "End"].includes(event.key))
      event.preventDefault();
    this.onThumbKey(event.target, event.key);
  }

  protected onPointerup() {
    this.dragging.set(null);
  }

  protected onPointercancel() {
    this.dragging.set(null);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=slider.ts.map
