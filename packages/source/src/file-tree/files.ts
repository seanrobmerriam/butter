export type FileChange = "added" | "modified" | "deleted" | "renamed";

export interface FileTreeNode {
	/** Unique in the tree, such as the path. */
	id: string;
	/** The file's or folder's name. */
	label: string;
	/** What's inside: makes it a folder. */
	children?: FileTreeNode[];
	/** How the file changed, shown as a coloured letter. */
	change?: FileChange;
}

/** How the file with this id changed, wherever it is in the tree. */
export function changeOf(files: FileTreeNode[], id: string): FileChange | undefined {
	for (const file of files) {
		if (file.id === id) return file.change;
		const inside = file.children ? changeOf(file.children, id) : undefined;
		if (inside) return inside;
	}
	return undefined;
}

export const changeClasses: Record<FileChange, string> = {
	added: "text-success-foreground",
	modified: "text-warning-foreground",
	deleted: "text-destructive-foreground",
	renamed: "text-info-foreground",
};

