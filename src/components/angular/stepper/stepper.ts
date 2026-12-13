import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { ownParts, ownTarget } from "../lib/dom";
import {
  Component,
  ElementRef,
  InjectionToken,
  Injector,
  type OnInit,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  linkedSignal,
  model,
  signal,
  untracked,
  viewChild,
} from "@angular/core";

export interface StepperState {
  /** The active step, from 0. */
  active: number;
  /** How many steps there are. */
  total: number;
  /** The furthest step reached, in linear mode; the steps past it are locked. */
  reached: number;
  linear: boolean;
}

export interface StepperProps {
  orientation?: "horizontal" | "vertical";
  /**
   * Gate navigation: steps beyond the furthest step reached so far can't be
   * clicked. Advance by setting `v-model:step` (from a Next button) instead.
   */
  linear?: boolean;
}

const scope = "[data-stepper]";

export const StepperStateKey = new InjectionToken<{ readonly value: StepperState }>(
  "astroaccess.stepper.state",
);

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-stepper",
  imports: [ScopeAttributes, Fallthrough],
  providers: [{ provide: StepperStateKey, useFactory: () => refObject(inject(Stepper).state) }],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let orientation = this.orientation();
    @let linear = this.linear();
    @let step = this.step();
    <div
      #root
      class="stepper flex"
      [class]="[orientation === 'horizontal' ? 'w-full flex-row items-center' : 'flex-col', this.class()].join(' ')"
      data-stepper="true"
      [attr.data-orientation]="'data-orientation' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-orientation'] : orientation"
      [attr.data-active-step]="'data-active-step' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-active-step'] : step"
      [attr.data-linear]="'data-linear' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-linear'] : linear ? 'true' : undefined"
      aria-label="Progress"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <nav role="presentation" class="contents" (click)="onClick($event)">
        <ng-content />
      </nav>
    </div>
  `,
})
export default class Stepper implements OnInit {
  readonly orientation = input<"horizontal" | "vertical", "horizontal" | "vertical" | undefined>(
    "horizontal",
    { transform: (value) => (value === undefined ? "horizontal" : value) },
  );
  readonly linear = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly step = model<number>(0);
  private readonly root = viewChild<ElementRef<HTMLDivElement>>("root");
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly total = signal(0);
  private readonly reached = linkedSignal(() => untracked(() => this.step()));
  readonly state = computed((): StepperState => ({
    active: this.step(),
    total: this.total(),
    reached: this.reached(),
    linear: this.linear(),
  }));

  constructor() {
    afterNextRender(() => {
      this.total.set(
        ownParts(this.root()?.nativeElement ?? null, "[data-stepper-item]", scope).length,
      );
    });
  }

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.reached();

    let lastStep = this.step();
    effect(
      () => {
        const next = this.step();
        if (Object.is(next, lastStep)) return;
        lastStep = next;
        untracked(() => {
          this.reached.set(Math.max(this.reached(), next));
        });
      },
      { injector: this.injector },
    );
  }

  protected onClick(event: MouseEvent) {
    const trigger = ownTarget(event.target, event.currentTarget, "[data-stepper-trigger]", scope);
    const item = trigger?.closest<HTMLElement>("[data-stepper-item]");
    const next = Number(item?.dataset["step"] ?? "-1");
    if (next < 0 || (this.linear() && next > this.reached())) return;
    this.step.set(next);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=stepper.ts.map
