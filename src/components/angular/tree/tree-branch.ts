import { Fallthrough } from "../_unframework/Fallthrough";
import type { Listeners } from "../_unframework/Listeners";
import { ScopeAttributes } from "../_unframework/ScopeAttributes";
import HugeIcon from "../icon/huge-icon";
import { Folder01Icon, FolderOpenIcon } from "../icon/icons";
import type { TreeNodeData } from "./nodes";
import { TreeExpandedKey } from "./tree";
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

export interface TreeBranchProps {
  nodes: TreeNodeData[];
  /** 1 for the tree's top level. */
  level: number;
  /** The tree's accessible name, at the top level. */
  label?: string;
}

const rowClasses =
  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/** A ref as a descendant injects it (ADR-0054): its value through a getter, read as it changes. */
function refObject<T>(ref: () => T): { readonly value: T } {
  return {
    get value() {
      return ref();
    },
  };
}

/** What a template of `TreeBranch`'s `node` slot reads: the slot's props. */
export type TreeBranchNodeContext = { node: TreeNodeData; open: boolean };

/** A template of `TreeBranch`'s `node` slot, its `let-` variables typed (ADR-0056). */
@Directive({ selector: "ng-template[ufTreeBranchNode]" })
export class TreeBranchNode {
  static ngTemplateContextGuard(
    _directive: TreeBranchNode,
    _context: unknown,
  ): _context is TreeBranchNodeContext & { $implicit: TreeBranchNodeContext } {
    return true;
  }
}

@Component({
  selector: "uf-tree-branch",
  imports: [HugeIcon, TreeBranchNode, NgTemplateOutlet, ScopeAttributes, Fallthrough],
  host: { "[attr.class]": "null", "[attr.style]": "'display: contents;'" },
  preserveWhitespaces: false,
  template: `
    @let nodes = this.nodes();
    @let level = this.level();
    @let label = this.label();
    @let expanded = this.expanded();
    <ul
      [attr.role]="'role' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['role'] : level === 1 ? 'tree' : 'group'"
      [attr.aria-label]="'aria-label' in (this.ufAttributes() ?? {}) ? this.ufAttributes()?.['aria-label'] : level === 1 ? label : undefined"
      [class]="[level === 1 ? null : 'ml-4 border-l pl-2', this.class()].join(' ')"
      [style]="this.style()"
      [ufFallthrough]="{ attributes: this.ufAttributes(), listeners: this.ufListeners() }"
      [ufScope]="this.host"
      #ufElement
    >
      @for (node of nodes; track node.id; let index = $index) {
        <li
          role="treeitem"
          [attr.aria-level]="level"
          [attr.aria-setsize]="nodes.length"
          [attr.aria-posinset]="index + 1"
          [attr.aria-expanded]="node.children ? (expanded.value.includes(node.id) ? 'true' : 'false') : undefined"
          class="tree-item"
          data-tree-item="true"
          [attr.data-state]="expanded.value.includes(node.id) ? 'open' : 'closed'"
        >
          @switch (node.href && !node.children ? "a" : "div") {
            @case ("a") {
              <a
                [attr.href]="node.href && !node.children ? node.href : undefined"
                [attr.tabindex]="level === 1 && index === 0 ? 0 : -1"
                [class]="rowClasses"
                data-tree-row="true"
                [attr.data-id]="node.id"
                [attr.data-branch]="node.children ? '' : undefined"
              >
                @if (node.children) {
                  <span class="inline-flex shrink-0 items-center justify-center" aria-hidden="true">
                    @if (expanded.value.includes(node.id)) {
                      <uf-huge-icon [icon]="FolderOpenIcon" [class]="'size-4'" />
                    } @else {
                      <uf-huge-icon [icon]="Folder01Icon" [class]="'size-4'" />
                    }
                  </span>
                }
                @if (this.nodeTemplate(); as template) {
                  <ng-container
                    [ngTemplateOutlet]="template"
                    [ngTemplateOutletContext]="{ $implicit: { node: node, open: expanded.value.includes(node.id) }, node: node, open: expanded.value.includes(node.id) }"
                  />
                } @else {
                  <span>{{ node.label }}</span>
                }
              </a>
            } @case ("div") {
              <div
                [attr.tabindex]="level === 1 && index === 0 ? 0 : -1"
                [class]="rowClasses"
                data-tree-row="true"
                [attr.data-id]="node.id"
                [attr.data-branch]="node.children ? '' : undefined"
              >
                @if (node.children) {
                  <span class="inline-flex shrink-0 items-center justify-center" aria-hidden="true">
                    @if (expanded.value.includes(node.id)) {
                      <uf-huge-icon [icon]="FolderOpenIcon" [class]="'size-4'" />
                    } @else {
                      <uf-huge-icon [icon]="Folder01Icon" [class]="'size-4'" />
                    }
                  </span>
                }
                @if (this.nodeTemplate(); as template) {
                  <ng-container
                    [ngTemplateOutlet]="template"
                    [ngTemplateOutletContext]="{ $implicit: { node: node, open: expanded.value.includes(node.id) }, node: node, open: expanded.value.includes(node.id) }"
                  />
                } @else {
                  <span>{{ node.label }}</span>
                }
              </div>
            }
          }
          @if (node.children) {
            <div
              data-tree-children="true"
              [class]="expanded.value.includes(node.id) ? null : 'hidden'"
            >
              <uf-tree-branch [nodes]="node.children" [level]="level + 1">
                @if (this.nodeTemplate(); as template) {
                  <ng-template ufTreeBranchNode>
                    <ng-container [ngTemplateOutlet]="template" />
                  </ng-template>
                }
              </uf-tree-branch>
            </div>
          }
        </li>
      }
    </ul>
    <ng-content select="[ufTreeBranchNode]" />
  `,
})
export default class TreeBranch implements OnInit {
  readonly nodes = input.required<TreeNodeData[]>();
  readonly level = input.required<number>();
  readonly label = input<string>();
  readonly class = input<string>();
  readonly style = input<Record<string, string | null | undefined>>();
  readonly ufAttributes = input<Record<string, unknown>>();
  readonly ufListeners = input<Listeners>();
  protected readonly nodeTemplate = contentChild(TreeBranchNode, { read: TemplateRef });
  readonly ufElement = viewChild<ElementRef<HTMLUListElement>>("ufElement");
  private readonly injector = inject(Injector);
  private readonly none = computed((): string[] => []);
  protected readonly expanded = computed(() =>
    untracked(
      () =>
        this.injector.get(TreeExpandedKey, null, { optional: true, skipSelf: true }) ??
        refObject(this.none),
    ),
  );
  protected readonly Folder01Icon = Folder01Icon;
  protected readonly FolderOpenIcon = FolderOpenIcon;
  protected readonly rowClasses = rowClasses;

  ngOnInit(): void {
    // Read once the inputs are set: these keep the values they start with.
    this.expanded();
  }
  protected readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
}
//# sourceMappingURL=tree-branch.ts.map
