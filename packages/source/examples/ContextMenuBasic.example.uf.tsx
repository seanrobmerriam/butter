import ContextMenu from "../src/context-menu/ContextMenu.uf.tsx";
import ContextMenuContent from "../src/context-menu/ContextMenuContent.uf.tsx";
import ContextMenuItem from "../src/context-menu/ContextMenuItem.uf.tsx";
import ContextMenuSeparator from "../src/context-menu/ContextMenuSeparator.uf.tsx";
import ContextMenuShortcut from "../src/context-menu/ContextMenuShortcut.uf.tsx";
import ContextMenuTrigger from "../src/context-menu/ContextMenuTrigger.uf.tsx";

/**
 * Right-click the area.
 * @category Context Menu
 */
export default function ContextMenuBasic() {
	return (
		<ContextMenu>
			<ContextMenuTrigger>
				<div class="flex h-40 w-72 items-center justify-center rounded-md border border-dashed text-sm">Right-click here</div>
			</ContextMenuTrigger>
			<ContextMenuContent>
				<ContextMenuItem>
					Back <ContextMenuShortcut>⌘[</ContextMenuShortcut>
				</ContextMenuItem>
				<ContextMenuItem>
					Reload <ContextMenuShortcut>⌘R</ContextMenuShortcut>
				</ContextMenuItem>
				<ContextMenuSeparator />
				<ContextMenuItem destructive={true}>Delete</ContextMenuItem>
			</ContextMenuContent>
		</ContextMenu>
	);
}
