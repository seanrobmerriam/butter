import Button from "../src/button/Button.uf.tsx";
import Input from "../src/input/Input.uf.tsx";
import Popover from "../src/popover/Popover.uf.tsx";
import PopoverContent from "../src/popover/PopoverContent.uf.tsx";
import PopoverTrigger from "../src/popover/PopoverTrigger.uf.tsx";

/**
 * Toggles on click; a click outside or Escape closes it.
 * @category Popover
 */
export default function PopoverBasic() {
	return (
		<div class="h-64">
			<Popover>
				<PopoverTrigger>
					<Button variant="outline">Open popover</Button>
				</PopoverTrigger>
				<PopoverContent>
					<p class="mb-2 text-sm font-medium">Dimensions</p>
					<Input placeholder="Width" />
				</PopoverContent>
			</Popover>
		</div>
	);
}
