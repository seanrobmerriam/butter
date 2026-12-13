import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import HugeIcon from "../icon/huge-icon";
import { Search01Icon } from "../icon/icons";
import { CommandIdKey, type CommandState, CommandStateKey } from "./command";
import { itemId } from "./match";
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

export interface CommandInputProps {
  placeholder?: string;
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
  selector: "uf-command-input",
  imports: [HugeIcon, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let placeholder = this.placeholder();
    @let state = this.state();
    @let base = this.base();
    <div class="flex items-center gap-2 border-b px-3" [ufScope]="this.host" #ufElement>
      <uf-huge-icon [icon]="Search01Icon" [class]="'size-4 shrink-0 text-muted-foreground'" />
      <input
        type="text"
        data-command-input="true"
        role="combobox"
        aria-expanded="true"
        aria-autocomplete="list"
        aria-haspopup="listbox"
        [attr.aria-controls]="'aria-controls' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-controls'] : base + '-list'"
        [attr.aria-activedescendant]="'aria-activedescendant' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-activedescendant'] : state.value.active ? itemId(base, state.value.active) : undefined"
        autocomplete="off"
        autocorrect="off"
        spellcheck="false"
        class="flex h-10 w-full border-0 bg-transparent text-sm outline-none focus:ring-0 placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
        [attr.placeholder]="'placeholder' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['placeholder'] : placeholder"
        [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
        [class]="this.class()"
        [style]="this.style()"
      />
    </div>
  `,
})
export default class CommandInput implements OnInit {
  readonly placeholder = input<string, string | undefined>("Search...", {
    transform: (value) => (value === undefined ? "Search..." : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly empty = computed((): CommandState => ({ query: "", active: "", matches: 0 }));
  protected readonly state = computed(() =>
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
  protected readonly Search01Icon = Search01Icon;
  protected readonly itemId = itemId;

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.state();
    this.base();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=command-input.ts.map
