import Command from "../src/command/Command.uf.tsx";
import CommandEmpty from "../src/command/CommandEmpty.uf.tsx";
import CommandGroup from "../src/command/CommandGroup.uf.tsx";
import CommandInput from "../src/command/CommandInput.uf.tsx";
import CommandItem from "../src/command/CommandItem.uf.tsx";
import CommandList from "../src/command/CommandList.uf.tsx";
import CommandShortcut from "../src/command/CommandShortcut.uf.tsx";

/**
 * Type to filter; Up, Down and Enter pick.
 * @category Command
 */
export default function CommandBasic() {
	return (
		<Command class="w-80 rounded-lg border">
			<CommandInput />
			<CommandList>
				<CommandEmpty />
				<CommandGroup heading="Suggestions">
					<CommandItem value="calendar">Calendar</CommandItem>
					<CommandItem value="search emoji">Search emoji</CommandItem>
					<CommandItem value="calculator">Calculator</CommandItem>
				</CommandGroup>
				<CommandGroup heading="Settings">
					<CommandItem value="profile">
						Profile <CommandShortcut>⌘P</CommandShortcut>
					</CommandItem>
				</CommandGroup>
			</CommandList>
		</Command>
	);
}
