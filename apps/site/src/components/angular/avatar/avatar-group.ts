import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import {
  Component,
  ElementRef,
  ViewEncapsulation,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from "@angular/core";

export type AvatarGroupSize = "sm" | "default" | "lg";

export interface AvatarGroupProps {
  /** Shows at most this many avatars (1 to 12), then a "+N" for the rest. */
  max?: number;
  size?: AvatarGroupSize;
}

const overflowSizes: Record<AvatarGroupSize, string> = {
  sm: "size-8 text-xs",
  default: "size-10 text-sm",
  lg: "size-12 text-base",
};

@Component({
  selector: "uf-avatar-group",
  imports: [ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let max = this.max();
    @let size = this.size();
    @let overflow = this.overflow();
    <div
      #root
      class="flex -space-x-3"
      data-avatar-group="true"
      [attr.data-max]="'data-max' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-max'] : max"
      [attr.data-size]="'data-size' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-size'] : size"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      data-uf-ca572059=""
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content />
      @if (overflow > 0) {
        <span
          data-avatar-overflow="true"
          class="relative flex shrink-0 items-center justify-center rounded-full border-2 border-background bg-muted text-muted-foreground font-medium"
          [class]="overflowSizes[size]"
          data-uf-ca572059=""
        >+{{ overflow }}</span>
      }
    </div>
  `,
  styleUrl: "./AvatarGroup.uf.tsx.css",
  encapsulation: ViewEncapsulation.None,
})
export default class AvatarGroup {
  readonly max = input<number>();
  readonly size = input<AvatarGroupSize, AvatarGroupSize | undefined>("default", {
    transform: (value) => (value === undefined ? "default" : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  private readonly root = viewChild<ElementRef<HTMLDivElement>>("root");
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  private readonly count = signal(0);
  protected readonly overflow = computed(() =>
    this.max() !== undefined && this.max()! > 0 ? Math.max(0, this.count() - this.max()!) : 0,
  );
  protected readonly overflowSizes = overflowSizes;

  constructor() {
    afterNextRender(() => {
      const avatars = this.root()?.nativeElement.querySelectorAll(
        ":scope > :not([data-avatar-overflow])",
      );
      this.count.set(avatars?.length ?? 0);
    });
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=avatar-group.ts.map
