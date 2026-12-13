import Button from "../src/button/Button.uf.tsx";
import Card from "../src/card/Card.uf.tsx";
import CardContent from "../src/card/CardContent.uf.tsx";
import CardDescription from "../src/card/CardDescription.uf.tsx";
import CardFooter from "../src/card/CardFooter.uf.tsx";
import CardHeader from "../src/card/CardHeader.uf.tsx";
import CardTitle from "../src/card/CardTitle.uf.tsx";

/**
 * A card with header, content and footer.
 * @category Card
 */
export default function CardBasic() {
	return (
		<Card class="w-80">
			<CardHeader>
				<CardTitle>Create project</CardTitle>
				<CardDescription>Deploy your new project in one click.</CardDescription>
			</CardHeader>
			<CardContent>Cards hold related content and actions.</CardContent>
			<CardFooter>
				<Button size="sm">Deploy</Button>
			</CardFooter>
		</Card>
	);
}
