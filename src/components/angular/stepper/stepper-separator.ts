import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { type StepperState, StepperStateKey } from "./stepper";
import {
  Component,
  ElementRef,
  Injector,
  type OnInit,
  computed,
  inject,
  input,
  untracked,
  viewChild,
} from "@angular/core";

export interface StepperSeparatorProps {
  /** The step this separator follows; it shows completed once that step is done. */
  step?: number;
}

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-stepper-separator",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let completed = this.completed();
    <div
      class="rounded-full bg-border data-[state=completed]:bg-primary transition-colors [[data-orientation=horizontal]_&amp;]:h-0.5 [[data-orientation=horizontal]_&amp;]:flex-1 [[data-orientation=horizontal]_&amp;]:min-w-3 [[data-orientation=horizontal]_&amp;]:mx-3 [[data-orientation=vertical]_&amp;]:w-0.5 [[data-orientation=vertical]_&amp;]:h-8 [[data-orientation=vertical]_&amp;]:flex-none [[data-orientation=vertical]_&amp;]:my-1 [[data-orientation=vertical]_&amp;]:ml-[15px]"
      data-stepper-separator="true"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : completed ? 'completed' : 'upcoming'"
      aria-hidden="true"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    ></div>
  `,
})
export default class StepperSeparator implements OnInit {
  readonly step = input<number>();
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
  protected readonly completed = computed(
    () => this.step() !== undefined && this.step()! < this.stepper().value.active,
  );

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.stepper();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=stepper-separator.ts.map
