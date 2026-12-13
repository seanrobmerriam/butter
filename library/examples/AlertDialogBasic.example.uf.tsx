import AlertDialog from "../src/alert-dialog/AlertDialog.uf.tsx";
import AlertDialogAction from "../src/alert-dialog/AlertDialogAction.uf.tsx";
import AlertDialogCancel from "../src/alert-dialog/AlertDialogCancel.uf.tsx";
import AlertDialogContent from "../src/alert-dialog/AlertDialogContent.uf.tsx";
import AlertDialogDescription from "../src/alert-dialog/AlertDialogDescription.uf.tsx";
import AlertDialogFooter from "../src/alert-dialog/AlertDialogFooter.uf.tsx";
import AlertDialogHeader from "../src/alert-dialog/AlertDialogHeader.uf.tsx";
import AlertDialogOverlay from "../src/alert-dialog/AlertDialogOverlay.uf.tsx";
import AlertDialogTitle from "../src/alert-dialog/AlertDialogTitle.uf.tsx";
import AlertDialogTrigger from "../src/alert-dialog/AlertDialogTrigger.uf.tsx";
import Button from "../src/button/Button.uf.tsx";

/**
 * A confirmation that only its buttons or Escape close.
 * @category Alert Dialog
 */
export default function AlertDialogBasic() {
	return (
		<AlertDialog>
			<AlertDialogTrigger>
				<Button variant="destructive">Delete account</Button>
			</AlertDialogTrigger>
			<AlertDialogOverlay />
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>Are you sure?</AlertDialogTitle>
					<AlertDialogDescription>This can't be undone.</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>Cancel</AlertDialogCancel>
					<AlertDialogAction variant="destructive">Delete</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}
