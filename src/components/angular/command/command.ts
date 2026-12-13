import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { clickTarget, ownTarget } from "../lib/dom";
import { itemByValue, selectableItems, stepActive } from "./match";
import {
  Component,
  ElementRef,
  InjectionToken,
  Injector,
  type OnInit,
  afterNextRender,
  afterRenderEffect,
  computed,
  inject,
  input,
  output,
  signal,
  untracked,
  viewChild,
} from "@angular/core";

export interface CommandState {
  /** What the CommandInput holds. */
  query: string;
  /** The highlighted item's value. */
  active: string;
  /** How many items match the query. */
  matches: number;
}

const scope = "[data-command]";

const idCounter = new InjectionToken<{ next: number }>("idCounter", {
  factory: () => ({ next: 0 }),
});

export const CommandStateKey = new InjectionToken<{ readonly value: CommandState }>(
  "astroaccess.command.state",
);

export const CommandIdKey = new InjectionToken<string>("astroaccess.command.id");

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

@Component({
  selector: "uf-command",
  imports: [ScopeAttributes, Fallthrough],
  providers: [
    { provide: CommandStateKey, useFactory: () => refObject(inject(Command).state) },
    { provide: CommandIdKey, useFactory: () => inject(Command).id },
  ],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    <div
      #root
      role="presentation"
      class="flex h-full w-full flex-col overflow-hidden rounded-lg bg-popover text-popover-foreground"
      data-command="true"
      (input)="onInput($event)"
      (click)="onClick($event)"
      (mouseover)="onPoint($event.target, $event.currentTarget)"
      (focusin)="onPoint($event.target, $event.currentTarget)"
      (keydown)="onKeydown_1($event)"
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
export default class Command implements OnInit {
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufSelect = output<string>();
  private readonly root = viewChild<ElementRef<HTMLDivElement>>("root");
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly query = signal("");
  private readonly active = signal("");
  private readonly matches = signal(0);
  readonly id = `uf-id-command-${inject(idCounter).next++}`;
  readonly state = computed((): CommandState => ({
    query: this.query(),
    active: this.active(),
    matches: this.matches(),
  }));

  constructor() {
    afterNextRender(() => {
      this.refresh();
    });
  }

  ngOnInit(): void {
    const currentQuery = computed(() => this.query());
    let lastQuery = currentQuery();
    afterRenderEffect(
      () => {
        const value = currentQuery();
        if (Object.is(value, lastQuery)) return;
        lastQuery = value;
        untracked(() => this.refresh());
      },
      { injector: this.injector },
    );
  }

  private refresh() {
    const items = selectableItems(this.root()?.nativeElement ?? null);
    this.matches.set(items.length);
    if (!items.some((item) => item.dataset["value"] === this.active()))
      this.active.set(items[0]?.dataset["value"] ?? "");
  }

  protected onInput(event: Event) {
    const target = event.target;
    if (
      target instanceof HTMLInputElement &&
      ownTarget(target, event.currentTarget, "[data-command-input]", scope)
    ) {
      this.query.set(target.value);
    }
  }

  protected onClick(event: MouseEvent) {
    const item = ownTarget(event.target, event.currentTarget, "[data-command-item]", scope);
    const value = item?.dataset["value"];
    if (value === undefined || item?.dataset["disabled"] === "true") return;
    this.active.set(value);
    this.ufSelect.emit(value);
  }

  protected onPoint(target: EventTarget | null, self: EventTarget | null) {
    const value = ownTarget(target, self, "[data-command-item]", scope)?.dataset["value"];
    if (value !== undefined) this.active.set(value);
  }

  private onKeydown(event: KeyboardEvent) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      this.active.set(
        stepActive(
          this.root()?.nativeElement ?? null,
          this.active(),
          event.key === "ArrowDown" ? 1 : -1,
        ) ?? this.active(),
      );
    } else if (event.key === "Enter") {
      clickTarget(itemByValue(this.root()?.nativeElement ?? null, this.active()));
    }
  }

  protected onKeydown_1(event: KeyboardEvent) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter")
      event.preventDefault();
    this.onKeydown(event);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=command.ts.map
