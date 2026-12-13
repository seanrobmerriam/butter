import Alert from "../src/alert/Alert.uf.tsx";
import AlertDescription from "../src/alert/AlertDescription.uf.tsx";
import AlertTitle from "../src/alert/AlertTitle.uf.tsx";

/**
 * Alert with title and description.
 * @category Alert
 */
export default function Alerts() {
	return (
		<div class="grid w-96 gap-3">
			<Alert>
				<AlertTitle>Heads up</AlertTitle>
				<AlertDescription>You can add components to your app.</AlertDescription>
			</Alert>
			<Alert variant="destructive">
				<AlertTitle>Error</AlertTitle>
				<AlertDescription>Your session has expired.</AlertDescription>
			</Alert>
		</div>
	);
}
