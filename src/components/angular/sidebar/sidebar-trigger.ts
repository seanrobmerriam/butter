import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import HugeIcon from "../icon/huge-icon";
import { PanelLeftIcon } from "../icon/icons";
import { requestSidebarToggle } from "./toggle";
import { Component, ElementRef, inject, input, viewChild } from "@angular/core";

export interface SidebarTriggerProps {
  /** The id of the sidebar it toggles; without it, the nearest one. */
  target?: string;
}

@Component({
  selector: "uf-sidebar-trigger",
  imports: [HugeIcon, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let target = this.target();
    <button
      type="button"
      class="inline-flex size-8 items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      data-sidebar-trigger="true"
      aria-label="Toggle sidebar"
      [attr.aria-controls]="'aria-controls' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-controls'] : target"
      (click)="void requestSidebarToggle($event.currentTarget, target)"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <ng-content>
        <uf-huge-icon [icon]="PanelLeftIcon" [class]="'size-4'" />
      </ng-content>
    </button>
  `,
})
export default class SidebarTrigger {
  readonly target = input<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly ufElement = viewChild<ElementRef<HTMLButtonElement>>("ufElement");
  protected readonly PanelLeftIcon = PanelLeftIcon;
  protected readonly requestSidebarToggle = requestSidebarToggle;
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=sidebar-trigger.ts.map
