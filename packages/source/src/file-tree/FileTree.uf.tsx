import { defineModel } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { File01Icon } from "../icon/icons";
import Tree from "../tree/Tree.uf.tsx";
import { changeClasses, changeOf, type FileTreeNode } from "./files";

export interface FileTreeProps {
	/** The files and folders. */
	files: FileTreeNode[];
	/** The tree's accessible name. */
	label?: string;
	/** The ids of the folders open at first, when `v-model:expanded` isn't bound. */
	defaultExpanded?: string[];
	/** The id of the file selected at first, when `v-model:selected` isn't bound. */
	defaultSelected?: string;
}

/**
 * Files and folders, such as the ones an agent changed. Clicking a folder opens or closes it
 * (`v-model:expanded`), and clicking a file selects it (`v-model:selected`). It's a Tree, so it
 * has the same keyboard control.
 */
export default function FileTree({ files, label = "Files", defaultExpanded = [], defaultSelected = "" }: FileTreeProps) {
	/** The ids of the open folders. */
	const expanded = defineModel<string[]>("expanded");
	/** The id of the selected file. */
	const selected = defineModel<string>("selected");
	return (
		<div class="w-full rounded-lg border bg-card p-2 font-mono text-card-foreground" data-slot="file-tree">
			<Tree
				nodes={files}
				label={label}
				selectable={true}
				defaultExpanded={defaultExpanded}
				defaultSelected={defaultSelected}
				v-model:expanded={expanded.value}
				v-model:selected={selected.value}
			>
				{{
					node: ({ node }) => (
						<>
							{node.children ? null : <HugeIcon icon={File01Icon} class="size-4 shrink-0 text-muted-foreground" />}
							<span class={["truncate", changeOf(files, node.id) === "deleted" ? "line-through" : null]}>{node.label}</span>
							{changeOf(files, node.id) ? (
								<span class={["ms-auto shrink-0 text-xs font-semibold", changeClasses[changeOf(files, node.id) ?? "modified"]]}>
									<span aria-hidden="true">{(changeOf(files, node.id) ?? "").charAt(0).toUpperCase()}</span>
									<span class="sr-only">{changeOf(files, node.id)}</span>
								</span>
							) : null}
						</>
					),
				}}
			</Tree>
		</div>
	);
}
