import Menubar from "../src/menubar/Menubar.uf.tsx";
import MenubarContent from "../src/menubar/MenubarContent.uf.tsx";
import MenubarItem from "../src/menubar/MenubarItem.uf.tsx";
import MenubarMenu from "../src/menubar/MenubarMenu.uf.tsx";
import MenubarSeparator from "../src/menubar/MenubarSeparator.uf.tsx";
import MenubarShortcut from "../src/menubar/MenubarShortcut.uf.tsx";
import MenubarTrigger from "../src/menubar/MenubarTrigger.uf.tsx";

/**
 * Click a menu, then hover or use the arrows to move between menus.
 * @category Menubar
 */
export default function MenubarBasic() {
	return (
		<div class="h-56">
			<Menubar>
				<MenubarMenu>
					<MenubarTrigger>File</MenubarTrigger>
					<MenubarContent>
						<MenubarItem>
							New tab <MenubarShortcut>⌘T</MenubarShortcut>
						</MenubarItem>
						<MenubarItem>New window</MenubarItem>
						<MenubarSeparator />
						<MenubarItem>Print</MenubarItem>
					</MenubarContent>
				</MenubarMenu>
				<MenubarMenu>
					<MenubarTrigger>Edit</MenubarTrigger>
					<MenubarContent>
						<MenubarItem>Undo</MenubarItem>
						<MenubarItem>Redo</MenubarItem>
					</MenubarContent>
				</MenubarMenu>
			</Menubar>
		</div>
	);
}
