import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import HugeIcon from "../icon/huge-icon";
import { Link02Icon } from "../icon/icons";
import { type StepperState, StepperStateKey } from "./stepper";
import { StepperItemStepKey } from "./stepper-item";
import { stepLabel, stepState } from "./steps";
import { NgTemplateOutlet } from "@angular/common";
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

export interface StepperTriggerProps {
  /** Renders the trigger as a link. */
  href?: string;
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
  selector: "uf-stepper-trigger",
  imports: [HugeIcon, NgTemplateOutlet, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let href = this.href();
    @let stepper = this.stepper();
    @let step = this.step();
    @let state = this.state();
    @let locked = this.locked();
    <ng-template #defaultSlot>
      <ng-content />
    </ng-template>
    @switch (href ? "a" : "button") {
      @case ("a") {
        <a
          [attr.href]="'href' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['href'] : href"
          [attr.type]="'type' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['type'] : href ? undefined : 'button'"
          data-stepper-trigger="true"
          [attr.aria-label]="'aria-label' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-label'] : stepLabel(step, stepper.value.total, state)"
          [attr.aria-disabled]="'aria-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-disabled'] : locked ? 'true' : undefined"
          class="group relative inline-flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-medium transition-colors bg-muted text-muted-foreground [[data-state=completed]_&amp;]:bg-primary [[data-state=completed]_&amp;]:text-primary-foreground [[data-state=active]_&amp;]:bg-primary [[data-state=active]_&amp;]:text-primary-foreground [[data-state=upcoming]_&amp;]:bg-muted [[data-state=upcoming]_&amp;]:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
          [class]="this.class()"
          [style]="this.style()"
          [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
          [ufScope]="this.host"
          #ufElement
        >
          @if (href) {
            <span class="transition-opacity group-hover:opacity-0">
              <ng-container [ngTemplateOutlet]="defaultSlot" />
            </span>
            <uf-huge-icon
              [icon]="Link02Icon"
              [class]="'absolute size-4 opacity-0 transition-opacity group-hover:opacity-100'"
            />
          } @else {
            <ng-container [ngTemplateOutlet]="defaultSlot" />
          }
        </a>
      } @case ("button") {
        <button
          [attr.type]="'type' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['type'] : href ? undefined : 'button'"
          data-stepper-trigger="true"
          [attr.aria-label]="'aria-label' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-label'] : stepLabel(step, stepper.value.total, state)"
          [attr.aria-disabled]="'aria-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-disabled'] : locked ? 'true' : undefined"
          class="group relative inline-flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-medium transition-colors bg-muted text-muted-foreground [[data-state=completed]_&amp;]:bg-primary [[data-state=completed]_&amp;]:text-primary-foreground [[data-state=active]_&amp;]:bg-primary [[data-state=active]_&amp;]:text-primary-foreground [[data-state=upcoming]_&amp;]:bg-muted [[data-state=upcoming]_&amp;]:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-disabled:cursor-not-allowed aria-disabled:opacity-50"
          [class]="this.class()"
          [style]="this.style()"
          [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
          [ufScope]="this.host"
          #ufElement
        >
          @if (href) {
            <span class="transition-opacity group-hover:opacity-0">
              <ng-container [ngTemplateOutlet]="defaultSlot" />
            </span>
            <uf-huge-icon
              [icon]="Link02Icon"
              [class]="'absolute size-4 opacity-0 transition-opacity group-hover:opacity-100'"
            />
          } @else {
            <ng-container [ngTemplateOutlet]="defaultSlot" />
          }
        </button>
      }
    }
  `,
})
export default class StepperTrigger implements OnInit {
  readonly href = input<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLAnchorElement | HTMLButtonElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly initial = computed((): StepperState => ({
    active: 0,
    total: 0,
    reached: 0,
    linear: false,
  }));
  protected readonly stepper = computed(() =>
    untracked(
      () =>
        this.injector.get(StepperStateKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.initial),
    ),
  );
  protected readonly step = computed(() =>
    untracked(
      () => this.injector.get(StepperItemStepKey, null, { optional: true, skipSelf: true }) ?? 0,
    ),
  );
  protected readonly state = computed(() => stepState(this.step(), this.stepper().value.active));
  protected readonly locked = computed(
    () => this.stepper().value.linear && this.step() > this.stepper().value.reached,
  );
  protected readonly Link02Icon = Link02Icon;
  protected readonly stepLabel = stepLabel;

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.stepper();
    this.step();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=stepper-trigger.ts.map
