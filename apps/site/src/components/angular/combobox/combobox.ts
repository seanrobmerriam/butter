import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import Command from "../command/command";
import CommandEmpty from "../command/command-empty";
import CommandGroup from "../command/command-group";
import CommandList from "../command/command-list";
import CommandSeparator from "../command/command-separator";
import Popover from "../popover/popover";
import PopoverContent from "../popover/popover-content";
import ComboboxItem from "./combobox-item";
import ComboboxTrigger from "./combobox-trigger";
import { type ComboboxGroup, findOption } from "./options";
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

export interface ComboboxProps {
  /** The options, in groups; one group without a heading for a flat list. */
  groups: ComboboxGroup[];
  /** The value chosen at first, when `v-model:value` isn't bound. */
  defaultValue?: string;
  name?: string;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyMessage?: string;
  disabled?: boolean;
  clearable?: boolean;
  inputGroupControl?: boolean;
}

@Component({
  selector: "uf-combobox",
  imports: [
    Popover,
    ComboboxTrigger,
    PopoverContent,
    Command,
    CommandList,
    CommandEmpty,
    CommandGroup,
    ComboboxItem,
    CommandSeparator,
    ScopeAttributes,
    Fallthrough,
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let groups = this.groups();
    @let name = this.name();
    @let placeholder = this.placeholder();
    @let searchPlaceholder = this.searchPlaceholder();
    @let emptyMessage = this.emptyMessage();
    @let disabled = this.disabled();
    @let clearable = this.clearable();
    @let inputGroupControl = this.inputGroupControl();
    @let current = this.current();
    @let selected = this.selected();
    <div
      class="w-full"
      data-combobox="true"
      [attr.data-combobox-value]="'data-combobox-value' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-combobox-value'] : current"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <uf-popover [(open)]="this.open" [class]="'w-full'">
        <uf-combobox-trigger
          [label]="selected?.label ?? placeholder"
          [disabled]="disabled"
          [clearable]="clearable && selected !== undefined"
          [inputGroupControl]="inputGroupControl"
          (clear)="choose('')"
        />
        <uf-popover-content
          [align]="'start'"
          [side]="'bottom'"
          [class]="'w-full min-w-[220px] p-0'"
        >
          <uf-command [class]="'rounded-md border-0 shadow-none'" (ufSelect)="choose($event)">
            <div class="border-b px-3 py-2">
              <input
                type="text"
                data-command-input="true"
                role="combobox"
                aria-expanded="true"
                aria-autocomplete="list"
                aria-haspopup="listbox"
                autocomplete="off"
                autocorrect="off"
                spellcheck="false"
                class="flex h-9 w-full border-0 bg-transparent px-0 text-sm outline-none focus:ring-0 placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
                [attr.placeholder]="searchPlaceholder"
              />
            </div>
            <uf-command-list>
              <uf-command-empty>{{ emptyMessage }}</uf-command-empty>
              @for (group of groups; track group.heading ?? groupIndex; let groupIndex = $index) {
                <div class="contents">
                  <uf-command-group [heading]="group.heading">
                    @for (option of group.options; track option.value) {
                      <uf-combobox-item
                        [value]="option.value"
                        [label]="option.label"
                        [description]="option.description"
                        [meta]="option.meta"
                        [disabled]="option.disabled"
                        [checked]="option.value === current"
                      />
                    }
                  </uf-command-group>
                  @if (groupIndex < groups.length - 1) {
                    <uf-command-separator />
                  }
                </div>
              }
            </uf-command-list>
          </uf-command>
        </uf-popover-content>
      </uf-popover>
      @if (name) {
        <input type="hidden" [attr.name]="name" [attr.value]="current" data-combobox-input="true" />
      }
    </div>
  `,
})
export default class Combobox {
  readonly groups = input.required<ComboboxGroup[]>();
  readonly defaultValue = input<string, string | undefined>("", {
    transform: (value) => (value === undefined ? "" : value),
  });
  readonly name = input<string>();
  readonly placeholder = input<string, string | undefined>("Select an option", {
    transform: (value) => (value === undefined ? "Select an option" : value),
  });
  readonly searchPlaceholder = input<string, string | undefined>("Search...", {
    transform: (value) => (value === undefined ? "Search..." : value),
  });
  readonly emptyMessage = input<string, string | undefined>("No results found.", {
    transform: (value) => (value === undefined ? "No results found." : value),
  });
  readonly disabled = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly clearable = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly inputGroupControl = input<boolean, boolean | undefined>(false, {
    transform: (value) => (value === undefined ? false : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly value = model<string>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly open = signal(false);
  protected readonly current = computed(() => this.value() ?? this.defaultValue());
  protected readonly selected = computed(() => findOption(this.groups(), this.current()));

  protected choose(next: string) {
    this.value.set(next);
    this.open.set(false);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=combobox.ts.map
