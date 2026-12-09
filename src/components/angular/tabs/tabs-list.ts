import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { moveTabFocus } from "./keys";
import { TabsContextKey } from "./tabs";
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

@Component({
  selector: "uf-tabs-list",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let tabs = this.tabs();
    @let vertical = this.vertical();
    <div
      role="tablist"
      tabindex="-1"
      [attr.aria-orientation]="'aria-orientation' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-orientation'] : vertical ? 'vertical' : 'horizontal'"
      class="relative flex rounded-lg bg-muted p-1 text-muted-foreground gap-1"
      [class]="[vertical ? 'flex-col h-auto w-full' : 'w-fit h-10 items-center justify-center', this.class()].join(' ')"
      data-tabs-list="true"
      [attr.data-orientation]="'data-orientation' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-orientation'] : tabs?.orientation"
      (keydown)="onKeydown($event)"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
    </div>
  `,
})
export default class TabsList implements OnInit {
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  protected readonly tabs = computed(() =>
    untracked(
      () =>
        this.injector.get(TabsContextKey, null, { optional: true, skipSelf: true }) ?? undefined,
    ),
  );
  protected readonly vertical = computed(() =>
    untracked(() => this.tabs()?.orientation === "vertical"),
  );

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.tabs();
    this.vertical();
  }

  protected onKeydown(event: KeyboardEvent) {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key))
      event.preventDefault();
    moveTabFocus(event.currentTarget, event.key);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=tabs-list.ts.map
