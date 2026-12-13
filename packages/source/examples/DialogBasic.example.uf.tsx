import Button from "../src/button/Button.uf.tsx";
import Dialog from "../src/dialog/Dialog.uf.tsx";
import DialogClose from "../src/dialog/DialogClose.uf.tsx";
import DialogContent from "../src/dialog/DialogContent.uf.tsx";
import DialogDescription from "../src/dialog/DialogDescription.uf.tsx";
import DialogFooter from "../src/dialog/DialogFooter.uf.tsx";
import DialogHeader from "../src/dialog/DialogHeader.uf.tsx";
import DialogOverlay from "../src/dialog/DialogOverlay.uf.tsx";
import DialogTitle from "../src/dialog/DialogTitle.uf.tsx";
import DialogTrigger from "../src/dialog/DialogTrigger.uf.tsx";
import Input from "../src/input/Input.uf.tsx";

/**
 * Opens a modal; Escape, the overlay or the close button close it.
 * @category Dialog
 */
export default function DialogBasic() {
	return (
		<Dialog>
			<DialogTrigger>
				<Button variant="outline">Edit profile</Button>
			</DialogTrigger>
			<DialogOverlay />
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Edit profile</DialogTitle>
					<DialogDescription>Make changes to your profile here.</DialogDescription>
				</DialogHeader>
				<Input placeholder="Name" />
				<DialogFooter>
					<DialogClose>
						<Button>Save</Button>
					</DialogClose>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
