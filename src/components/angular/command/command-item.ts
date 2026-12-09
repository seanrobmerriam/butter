import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { CommandIdKey, type CommandState, CommandStateKey } from "./command";
import { itemId, matchesQuery } from "./match";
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

export interface CommandItemProps {
  /** What the Command's `select` reports, and what the query matches. */
  value: string;
  /** More words the query matches. */
  keywords?: string[];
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
  selector: "uf-command-item",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let value = this.value();
    @let disabled = this.disabled();
    @let base = this.base();
    @let shown = this.shown();
    @let selected = this.selected();
    <div
      [attr.id]="'id' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['id'] : itemId(base, value)"
      class="relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50"
      [class]="[shown ? null : 'hidden', this.class()].join(' ')"
      data-command-item="true"
      [attr.data-value]="'data-value' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-value'] : value"
      [attr.data-selected]="'data-selected' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-selected'] : selected ? 'true' : 'false'"
      [attr.data-disabled]="'data-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-disabled'] : disabled ? 'true' : undefined"
      role="option"
      [attr.aria-selected]="'aria-selected' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-selected'] : selected ? 'true' : 'false'"
      [attr.aria-disabled]="'aria-disabled' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-disabled'] : disabled ? 'true' : undefined"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </div>
  `,
})
export default class CommandItem implements OnInit {
  readonly value = input.required<string>();
  readonly keywords = input<string[], string[] | undefined>([], {
    transform: (value) => (value === undefined ? [] : value),
  });
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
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
    matchesQuery(this.state().value.query, [this.value(), ...this.keywords()]),
  );
  protected readonly selected = computed(() => this.state().value.active === this.value());
  protected readonly itemId = itemId;

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.state();
    this.base();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=command-item.ts.map
