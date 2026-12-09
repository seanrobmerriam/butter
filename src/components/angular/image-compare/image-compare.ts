import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { capturePointer } from "../slider/track";
import { comparePosition, compareStep } from "./compare";
import { Component, ElementRef, computed, inject, input, signal, viewChild } from "@angular/core";

export interface ImageCompareProps {
  /** Image shown on the left of the handle */
  before: string;
  /** Image shown on the right of the handle */
  after: string;
  beforeAlt?: string;
  afterAlt?: string;
  /** Initial handle position, 0–100 */
  defaultPosition?: number;
}

@Component({
  selector: "uf-image-compare",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let before = this.before();
    @let after = this.after();
    @let beforeAlt = this.beforeAlt();
    @let afterAlt = this.afterAlt();
    @let position = this.position();
    <div
      role="presentation"
      class="group relative w-full select-none overflow-hidden rounded-lg border touch-none"
      data-image-compare="true"
      [style]="{ '--position': position + '%', ...this.style() }"
      (pointerdown)="onDown($event.currentTarget, $event.pointerId, $event.clientX)"
      (pointermove)="onMove($event.currentTarget, $event.clientX)"
      (pointerup)="onPointerup()"
      (pointercancel)="onPointercancel()"
      [class]="this.class()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <img [attr.src]="after" [attr.alt]="afterAlt" class="block w-full" draggable="false" />
      <img
        [attr.src]="before"
        [attr.alt]="beforeAlt"
        draggable="false"
        class="absolute inset-0 size-full object-cover [clip-path:inset(0_calc(100%-var(--position))_0_0)]"
        data-image-compare-before="true"
      />
      <div
        class="absolute inset-y-0 left-[var(--position)] w-px -translate-x-1/2 bg-white/80 shadow-[0_0_8px_rgba(0,0,0,0.3)]"
        aria-hidden="true"
      ></div>
      <button
        type="button"
        role="slider"
        aria-label="Compare images"
        aria-valuemin="0"
        aria-valuemax="100"
        [attr.aria-valuenow]="Math.round(position)"
        data-image-compare-handle="true"
        class="absolute top-1/2 left-[var(--position)] flex size-8 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border bg-background text-muted-foreground shadow-md transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
        (keydown)="onCompareImagesKeydown($event)"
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
          <path d="m9 8-4 4 4 4M15 8l4 4-4 4" />
        </svg>
      </button>
    </div>
  `,
})
export default class ImageCompare {
  readonly before = input.required<string>();
  readonly after = input.required<string>();
  readonly beforeAlt = input<string, string | undefined>("Before", {
    transform: (value) => (value === undefined ? "Before" : value),
  });
  readonly afterAlt = input<string, string | undefined>("After", {
    transform: (value) => (value === undefined ? "After" : value),
  });
  readonly defaultPosition = input<number, number | undefined>(50, {
    transform: (value) => (value === undefined ? 50 : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly moved = signal<number | null>(null);
  private readonly dragging = signal(false);
  protected readonly position = computed(() =>
    Math.min(100, Math.max(0, this.moved() ?? this.defaultPosition())),
  );
  protected readonly Math = Math;

  protected onDown(target: EventTarget | null, pointerId: number, clientX: number) {
    this.dragging.set(true);
    capturePointer(target, pointerId);
    this.moved.set(comparePosition(target, clientX));
  }

  protected onMove(target: EventTarget | null, clientX: number) {
    if (this.dragging()) this.moved.set(comparePosition(target, clientX));
  }

  private onKey(key: string, shift: boolean) {
    const next = compareStep(key, this.position(), shift);
    if (next !== null) this.moved.set(next);
  }

  protected onPointerup() {
    this.dragging.set(false);
  }

  protected onPointercancel() {
    this.dragging.set(false);
  }

  protected onCompareImagesKeydown(event: KeyboardEvent) {
    if (["ArrowLeft", "ArrowDown", "ArrowRight", "ArrowUp", "Home", "End"].includes(event.key))
      event.preventDefault();
    this.onKey(event.key, event.shiftKey);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=image-compare.ts.map
