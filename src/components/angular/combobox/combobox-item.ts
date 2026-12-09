import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { CommandIdKey, type CommandState, CommandStateKey } from "../command/command";
import { itemId, matchesQuery } from "../command/match";
import HugeIcon from "../icon/huge-icon";
import { Tick02Icon } from "../icon/icons";
import { NgTemplateOutlet } from "@angular/common";
import {
  Component,
  Directive,
  ElementRef,
  Injector,
  type OnInit,
  TemplateRef,
  computed,
  contentChild,
  inject,
  input,
  untracked,
  viewChild,
} from "@angular/core";

export interface ComboboxItemProps {
  value: string;
  label?: string;
  description?: string;
  meta?: string;
  disabled?: boolean;
  /** Marks the chosen option with a check. */
  checked?: boolean;
}

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

/** A template of `ComboboxItem`'s `leftIcon` slot, which takes no `let-` variable (ADR-0056). */
@Directive({ selector: "ng-template[ufComboboxItemLeftIcon]" })
export class ComboboxItemLeftIcon {
  static ngTemplateContextGuard(
    _directive: ComboboxItemLeftIcon,
    _context: unknown,
  ): _context is Record<never, never> {
    return true;
  }
}

/** A template of `ComboboxItem`'s `rightIcon` slot, which takes no `let-` variable (ADR-0056). */
@Directive({ selector: "ng-template[ufComboboxItemRightIcon]" })
export class ComboboxItemRightIcon {
  static ngTemplateContextGuard(
    _directive: ComboboxItemRightIcon,
    _context: unknown,
  ): _context is Record<never, never> {
    return true;
  }
}

@Component({
  selector: "uf-combobox-item",
  imports: [HugeIcon, NgTemplateOutlet, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let value = this.value();
    @let label = this.label();
    @let description = this.description();
    @let meta = this.meta();
    @let disabled = this.disabled();
    @let checked = this.checked();
    @let base = this.base();
    @let shown = this.shown();
    @let selected = this.selected();
    <div
      [attr.id]="'id' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['id'] : itemId(base, value)"
      class="relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50"
      [class]="[shown ? null : 'hidden', this.class()].join(' ')"
      data-command-item="true"
      data-combobox-item="true"
      [attr.data-value]="'data-value' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-value'] : value"
      [attr.data-label]="'data-label' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-label'] : label"
      [attr.data-selected]="'data-selected' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-selected'] : selected ? 'true' : 'false'"
      [attr.data-disabled]="'data-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-disabled'] : disabled ? 'true' : undefined"
      role="option"
      [attr.aria-selected]="'aria-selected' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-selected'] : checked ? 'true' : 'false'"
      [attr.aria-disabled]="'aria-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-disabled'] : disabled ? 'true' : undefined"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      @if (this.leftIconTemplate(); as template) {
        <ng-container [ngTemplateOutlet]="template" />
      }
      <div class="flex min-w-0 flex-1 flex-col">
        @if (label === undefined) {
          <span class="truncate">
            <ng-content />
          </span>
        } @else {
          <span class="truncate">{{ label }}</span>
        }
        @if (description) {
          <span class="truncate text-sm text-muted-foreground">{{ description }}</span>
        }
      </div>
      @if (meta) {
        <span class="text-xs text-muted-foreground">{{ meta }}</span>
      }
      @if (this.rightIconTemplate(); as template) {
        <ng-container [ngTemplateOutlet]="template" />
      }
      <uf-huge-icon
        [icon]="Tick02Icon"
        [size]="'sm'"
        [class]="['text-current transition-opacity', checked ? 'opacity-100' : 'opacity-0'].join(' ')"
      />
    </div>
    <ng-content select="[ufComboboxItemLeftIcon]" />
    <ng-content select="[ufComboboxItemRightIcon]" />
  `,
})
export default class ComboboxItem implements OnInit {
  readonly value = input.required<string>();
  readonly label = input<string>();
  readonly description = input<string>();
  readonly meta = input<string>();
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly checked = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  protected readonly leftIconTemplate = contentChild(ComboboxItemLeftIcon, { read: TemplateRef });
  protected readonly rightIconTemplate = contentChild(ComboboxItemRightIcon, { read: TemplateRef });
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly empty = computed((): CommandState => ({ query: "", active: "", matches: 0 }));
  private readonly state = computed(() =>
    untracked(
      () =>
        this.injector.get(CommandStateKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.empty),
    ),
  );
  protected readonly base = computed(() =>
    untracked(
      () => this.injector.get(CommandIdKey, null, { optional: true, skipSelf: true }) ?? "",
    ),
  );
  protected readonly shown = computed(() =>
    matchesQuery(this.state().value.query, [this.value(), this.label()]),
  );
  protected readonly selected = computed(() => this.state().value.active === this.value());
  protected readonly Tick02Icon = Tick02Icon;
  protected readonly itemId = itemId;

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.state();
    this.base();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=combobox-item.ts.map
