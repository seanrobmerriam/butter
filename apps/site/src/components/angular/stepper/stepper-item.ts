import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { type StepperState, StepperStateKey } from "./stepper";
import { stepState } from "./steps";
import {
  Component,
  ElementRef,
  InjectionToken,
  Injector,
  type OnInit,
  computed,
  inject,
  input,
  untracked,
  viewChild,
} from "@angular/core";

export interface StepperItemProps {
  /** The step's index, from 0. */
  step: number;
}

export const StepperItemStepKey = new InjectionToken<number>("astroaccess.stepper.item-step");

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-stepper-item",
  imports: [ScopeAttributes, Fallthrough],
  providers: [{ provide: StepperItemStepKey, useFactory: () => inject(StepperItem).step() }],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let step = this.step();
    @let state = this.state();
    <div
      class="stepper-item flex min-w-0 items-center gap-3 [&amp;>:not([data-stepper-trigger])]:min-w-0"
      data-stepper-item="true"
      [attr.data-step]="'data-step' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-step'] : step"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : state"
      [attr.aria-current]="'aria-current' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-current'] : state === 'active' ? 'step' : undefined"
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
export default class StepperItem implements OnInit {
  readonly step = input.required<number>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly initial = computed((): StepperState => ({
    active: 0,
    total: 0,
    reached: 0,
    linear: false,
  }));
  private readonly stepper = computed(() =>
    untracked(
      () =>
        this.injector.get(StepperStateKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.initial),
    ),
  );
  protected readonly state = computed(() => stepState(this.step(), this.stepper().value.active));

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.stepper();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=stepper-item.ts.map
