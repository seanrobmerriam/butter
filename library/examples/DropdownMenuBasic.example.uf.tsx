import Button from "../src/button/Button.uf.tsx";
import DropdownMenu from "../src/dropdown-menu/DropdownMenu.uf.tsx";
import DropdownMenuCheckboxItem from "../src/dropdown-menu/DropdownMenuCheckboxItem.uf.tsx";
import DropdownMenuContent from "../src/dropdown-menu/DropdownMenuContent.uf.tsx";
import DropdownMenuItem from "../src/dropdown-menu/DropdownMenuItem.uf.tsx";
import DropdownMenuLabel from "../src/dropdown-menu/DropdownMenuLabel.uf.tsx";
import DropdownMenuRadioGroup from "../src/dropdown-menu/DropdownMenuRadioGroup.uf.tsx";
import DropdownMenuRadioItem from "../src/dropdown-menu/DropdownMenuRadioItem.uf.tsx";
import DropdownMenuSeparator from "../src/dropdown-menu/DropdownMenuSeparator.uf.tsx";
import DropdownMenuSub from "../src/dropdown-menu/DropdownMenuSub.uf.tsx";
import DropdownMenuSubContent from "../src/dropdown-menu/DropdownMenuSubContent.uf.tsx";
import DropdownMenuSubTrigger from "../src/dropdown-menu/DropdownMenuSubTrigger.uf.tsx";
import DropdownMenuTrigger from "../src/dropdown-menu/DropdownMenuTrigger.uf.tsx";

/**
 * Items, a submenu, checkbox and radio items.
 * @category Dropdown Menu
 */
export default function DropdownMenuBasic() {
	return (
		<div class="h-80">
			<DropdownMenu>
				<DropdownMenuTrigger>
					<Button variant="outline">Open menu</Button>
				</DropdownMenuTrigger>
				<DropdownMenuContent align="start">
					<DropdownMenuLabel>My account</DropdownMenuLabel>
					<DropdownMenuItem>Profile</DropdownMenuItem>
					<DropdownMenuItem>Settings</DropdownMenuItem>
					<DropdownMenuSub>
						<DropdownMenuSubTrigger>Invite</DropdownMenuSubTrigger>
						<DropdownMenuSubContent>
							<DropdownMenuItem>Email</DropdownMenuItem>
							<DropdownMenuItem>Message</DropdownMenuItem>
						</DropdownMenuSubContent>
					</DropdownMenuSub>
					<DropdownMenuSeparator />
					<DropdownMenuCheckboxItem>Show status bar</DropdownMenuCheckboxItem>
					<DropdownMenuSeparator />
					<DropdownMenuRadioGroup defaultValue="top">
						<DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
						<DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
					</DropdownMenuRadioGroup>
					<DropdownMenuSeparator />
					<DropdownMenuItem destructive={true}>Log out</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>
		</div>
	);
}
