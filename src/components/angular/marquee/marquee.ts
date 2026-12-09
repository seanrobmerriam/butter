import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import { NgTemplateOutlet } from "@angular/common";
import {
  Component,
  Directive,
  ElementRef,
  TemplateRef,
  ViewEncapsulation,
  contentChild,
  inject,
  input,
  viewChild,
} from "@angular/core";

export interface MarqueeProps {
  /** Seconds for one full loop. Lower is faster. */
  duration?: number;
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  /** Fade the edges out with a mask. */
  fade?: boolean;
  /** Gap between items in px. */
  gap?: number;
}

/** A template of `Marquee`'s `default` slot, which takes no `let-` variable (ADR-0056). */
@Directive({ selector: "ng-template[ufMarqueeDefault]" })
export class MarqueeDefault {
  static ngTemplateContextGuard(
    _directive: MarqueeDefault,
    _context: unknown,
  ): _context is Record<never, never> {
    return true;
  }
}

@Component({
  selector: "uf-marquee",
  imports: [NgTemplateOutlet, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let duration = this.duration();
    @let direction = this.direction();
    @let pauseOnHover = this.pauseOnHover();
    @let fade = this.fade();
    @let gap = this.gap();
    <div
      class="marquee relative flex overflow-hidden"
      [attr.data-direction]="'data-direction' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-direction'] : direction"
      [attr.data-pause-on-hover]="'data-pause-on-hover' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-pause-on-hover'] : pauseOnHover ? 'true' : undefined"
      [attr.data-fade]="'data-fade' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['data-fade'] : fade ? 'true' : undefined"
      [style]="{ '--marquee-duration': duration + 's', '--marquee-gap': gap + 'px', ...this.style() }"
      [class]="this.class()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      data-uf-59a45173=""
      [ufScope]="this.host"
      #ufElement
    >
      <div class="track flex shrink-0 items-center" data-uf-59a45173="">
        <div class="group flex shrink-0 items-center" data-uf-59a45173="">
          @if (this.defaultTemplate(); as template) {
            <ng-container [ngTemplateOutlet]="template" />
          }
        </div>
        <div class="group flex shrink-0 items-center" aria-hidden="true" data-uf-59a45173="">
          @if (this.defaultTemplate(); as template) {
            <ng-container [ngTemplateOutlet]="template" />
          }
        </div>
      </div>
    </div>
    <ng-content select="[ufMarqueeDefault]" />
  `,
  styleUrl: "./Marquee.uf.tsx.css",
  encapsulation: ViewEncapsulation.None,
})
export default class Marquee {
  readonly duration = input<number, number | undefined>(30, {
    transform: (value) => (value === undefined ? 30 : value),
  });
  readonly direction = input<"left" | "right", "left" | "right" | undefined>("left", {
    transform: (value) => (value === undefined ? "left" : value),
  });
  readonly pauseOnHover = input<boolean, boolean | undefined>(true, {
    transform: (value) => (value === undefined ? true : value),
  });
  readonly fade = input<boolean, boolean | undefined>(true, {
    transform: (value) => (value === undefined ? true : value),
  });
  readonly gap = input<number, number | undefined>(32, {
    transform: (value) => (value === undefined ? 32 : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  private readonly defaultTemplate = contentChild(MarqueeDefault, { read: TemplateRef });
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=marquee.ts.map
