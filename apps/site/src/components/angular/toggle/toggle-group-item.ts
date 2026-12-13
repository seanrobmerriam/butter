import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import {
  type ToggleSize,
  type ToggleVariant,
  toggleBase,
  toggleSizes,
  toggleVariants,
} from "./styles";
import {
  type ToggleGroupContext,
  ToggleGroupContextKey,
  ToggleGroupValueKey,
} from "./toggle-group";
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

export interface ToggleGroupItemProps {
  value: string;
  /** Defaults to the group's. */
  variant?: ToggleVariant;
  /** Defaults to the group's. */
  size?: ToggleSize;
  disabled?: boolean;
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
  selector: "uf-toggle-group-item",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let value = this.value();
    @let variant = this.variant();
    @let size = this.size();
    @let disabled = this.disabled();
    @let group = this.group();
    @let pressed = this.pressed();
    <button
      type="button"
      data-toggle-group-item="true"
      [attr.data-value]="'data-value' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-value'] : value"
      [attr.data-state]="'data-state' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-state'] : pressed ? 'on' : 'off'"
      [attr.aria-pressed]="'aria-pressed' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-pressed'] : pressed ? 'true' : 'false'"
      [attr.disabled]="'disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['disabled'] : disabled || (group.value?.disabled ?? false) ? '' : null"
      class="rounded-md"
      [class]="[toggleBase, toggleVariants[variant ?? group.value?.variant ?? 'default'], toggleSizes[size ?? group.value?.size ?? 'default'], this.class()].join(' ')"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </button>
  `,
})
export default class ToggleGroupItem implements OnInit {
  readonly value = input.required<string>();
  readonly variant = input<ToggleVariant>();
  readonly size = input<ToggleSize>();
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLButtonElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly none = computed((): string[] => []);
  private readonly pressedValues = computed(() =>
    untracked(
      () =>
        this.injector.get(ToggleGroupValueKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.none),
    ),
  );
  private readonly alone = computed((): ToggleGroupContext | undefined => undefined);
  protected readonly group = computed(() =>
    untracked(
      () =>
        this.injector.get(ToggleGroupContextKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.alone),
    ),
  );
  protected readonly pressed = computed(() => this.pressedValues().value.includes(this.value()));
  protected readonly toggleBase = toggleBase;
  protected readonly toggleSizes = toggleSizes;
  protected readonly toggleVariants = toggleVariants;

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.pressedValues();
    this.group();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=toggle-group-item.ts.map
