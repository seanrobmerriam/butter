import NavigationMenu from "../src/navigation-menu/NavigationMenu.uf.tsx";
import NavigationMenuContent from "../src/navigation-menu/NavigationMenuContent.uf.tsx";
import NavigationMenuItem from "../src/navigation-menu/NavigationMenuItem.uf.tsx";
import NavigationMenuLink from "../src/navigation-menu/NavigationMenuLink.uf.tsx";
import NavigationMenuList from "../src/navigation-menu/NavigationMenuList.uf.tsx";
import NavigationMenuTrigger from "../src/navigation-menu/NavigationMenuTrigger.uf.tsx";

/**
 * A navigation menu with one panel.
 * @category Navigation Menu
 */
export default function NavigationMenuBasic() {
	return (
		<NavigationMenu>
			<NavigationMenuList>
				<NavigationMenuItem>
					<NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
					<NavigationMenuContent>
						<NavigationMenuLink href="#intro">Introduction</NavigationMenuLink>
					</NavigationMenuContent>
				</NavigationMenuItem>
			</NavigationMenuList>
		</NavigationMenu>
	);
}
