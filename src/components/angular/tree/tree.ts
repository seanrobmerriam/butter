import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import {
  type TreeNodeData,
  firstChildRow,
  focusRow,
  parentRow,
  rowHasChildren,
  rowId,
} from "./nodes";
import TreeBranch, { TreeBranchNode } from "./tree-branch";
import { NgTemplateOutlet } from "@angular/common";
import {
  Component,
  Directive,
  ElementRef,
  InjectionToken,
  TemplateRef,
  computed,
  contentChild,
  inject,
  input,
  model,
  viewChild,
} from "@angular/core";

export interface TreeProps {
  nodes: TreeNodeData[];
  label?: string;
  /** The branches open at first, when `v-model:expanded` isn't bound. */
  defaultExpanded?: string[];
}

export const TreeExpandedKey = new InjectionToken<{ readonly value: string[] }>(
  "astroaccess.tree.expanded",
);

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

/** What a template of `Tree`'s `node` slot reads: the slot's props. */
export type TreeNodeContext = { node: TreeNodeData; open: boolean };

/** A template of `Tree`'s `node` slot, its `let-` variables typed (ADR-0056). */
@Directive({ selector: "ng-template[ufTreeNode]" })
export class TreeNode {
  static ngTemplateContextGuard(
    _directive: TreeNode,
    _context: unknown,
  ): _context is TreeNodeContext & { $implicit: TreeNodeContext } {
    return true;
  }
}

@Component({
  selector: "uf-tree",
  imports: [TreeBranch, TreeBranchNode, NgTemplateOutlet, ScopeAttributes, Fallthrough],
  providers: [{ provide: TreeExpandedKey, useFactory: () => refObject(inject(Tree).open) }],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let nodes = this.nodes();
    @let label = this.label();
    <div
      #root
      role="presentation"
      class="tree"
      data-tree="true"
      (click)="onClick($event)"
      (keydown)="onKeydown_1($event)"
      [class]="this.class()"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      <uf-tree-branch [nodes]="nodes" [level]="1" [label]="label">
        @if (this.nodeTemplate(); as template) {
          <ng-template ufTreeBranchNode>
            <ng-container [ngTemplateOutlet]="template" />
          </ng-template>
        }
      </uf-tree-branch>
    </div>
    <ng-content select="[ufTreeNode]" />
  `,
})
export default class Tree {
  readonly nodes = input.required<TreeNodeData[]>();
  readonly label = input<string, string | undefined>("Tree navigation", {
    transform: (value) => (value === undefined ? "Tree navigation" : value),
  });
  readonly defaultExpanded = input<string[], string[] | undefined>([], {
    transform: (value) => (value === undefined ? [] : value),
  });
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  readonly expanded = model<string[]>();
  protected readonly nodeTemplate = contentChild(TreeNode, { read: TemplateRef });
  private readonly root = viewChild<ElementRef<HTMLDivElement>>("root");
  readonly ufElement = viewChild<ElementRef<HTMLDivElement>>("ufElement");
  readonly open = computed(() => this.expanded() ?? this.defaultExpanded());

  private setOpen(id: string, value: boolean) {
    const current = this.open();
    if (value && !current.includes(id)) this.expanded.set([...current, id]);
    else if (!value && current.includes(id))
      this.expanded.set(current.filter((other) => other !== id));
  }

  protected onClick(event: MouseEvent) {
    const id = rowId(event.target);
    if (id !== null && rowHasChildren(event.target)) this.setOpen(id, !this.open().includes(id));
  }

  private onKeydown(event: KeyboardEvent) {
    const target = event.target;
    const id = rowId(target);
    if (id === null) return;
    const isOpen = this.open().includes(id);
    const branch = rowHasChildren(target);
    if (event.key === "ArrowDown") focusRow(this.root()?.nativeElement ?? null, target, "next");
    else if (event.key === "ArrowUp")
      focusRow(this.root()?.nativeElement ?? null, target, "previous");
    else if (event.key === "Home") focusRow(this.root()?.nativeElement ?? null, target, "first");
    else if (event.key === "End") focusRow(this.root()?.nativeElement ?? null, target, "last");
    else if (event.key === "ArrowRight" && branch && !isOpen) this.setOpen(id, true);
    else if (event.key === "ArrowRight" && branch) firstChildRow(target)?.focus();
    else if (event.key === "ArrowLeft" && branch && isOpen) this.setOpen(id, false);
    else if (event.key === "ArrowLeft") parentRow(target)?.focus();
  }

  protected onKeydown_1(event: KeyboardEvent) {
    if (["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key))
      event.preventDefault();
    this.onKeydown(event);
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=tree.ts.map
