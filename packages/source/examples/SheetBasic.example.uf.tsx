import Button from "../src/button/Button.uf.tsx";
import Sheet from "../src/sheet/Sheet.uf.tsx";
import SheetContent from "../src/sheet/SheetContent.uf.tsx";
import SheetDescription from "../src/sheet/SheetDescription.uf.tsx";
import SheetHeader from "../src/sheet/SheetHeader.uf.tsx";
import SheetOverlay from "../src/sheet/SheetOverlay.uf.tsx";
import SheetTitle from "../src/sheet/SheetTitle.uf.tsx";
import SheetTrigger from "../src/sheet/SheetTrigger.uf.tsx";

/**
 * A panel that slides from the right.
 * @category Sheet
 */
export default function SheetBasic() {
	return (
		<Sheet>
			<SheetTrigger>
				<Button variant="outline">Open sheet</Button>
			</SheetTrigger>
			<SheetOverlay />
			<SheetContent>
				<SheetHeader>
					<SheetTitle>Settings</SheetTitle>
					<SheetDescription>Adjust your preferences.</SheetDescription>
				</SheetHeader>
			</SheetContent>
		</Sheet>
	);
}
