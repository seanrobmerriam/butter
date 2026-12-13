import Button from "../src/button/Button.uf.tsx";
import Toaster from "../src/toast/Toaster.uf.tsx";
import { toast } from "../src/toast/toast";

/**
 * Each button shows a toast.
 * @category Toast
 */
export default function ToastBasic() {
	return (
		<div class="flex h-64 gap-2">
			<Button variant="outline" onClick={() => toast({ title: "Saved", description: "Your changes are saved." })}>
				Default
			</Button>
			<Button variant="outline" onClick={() => toast.success("Uploaded")}>
				Success
			</Button>
			<Button variant="outline" onClick={() => toast.destructive("Something went wrong")}>
				Error
			</Button>
			<Toaster />
		</div>
	);
}
