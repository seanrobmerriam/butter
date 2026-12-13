import Toggle from "../src/toggle/Toggle.uf.tsx";
import ToggleGroup from "../src/toggle/ToggleGroup.uf.tsx";
import ToggleGroupItem from "../src/toggle/ToggleGroupItem.uf.tsx";

/**
 * A toggle and a toggle group.
 * @category Toggle
 */
export default function ToggleGroupBasic() {
	return (
		<div class="flex items-center gap-4">
			<Toggle>B</Toggle>
			<ToggleGroup type="multiple" defaultValue={["left"]}>
				<ToggleGroupItem value="left">Left</ToggleGroupItem>
				<ToggleGroupItem value="center">Center</ToggleGroupItem>
				<ToggleGroupItem value="right">Right</ToggleGroupItem>
			</ToggleGroup>
		</div>
	);
}
