import Button from "../src/button/Button.uf.tsx";

/**
 * Every variant and size.
 * @category Button
 */
export default function Buttons() {
	return (
		<div class="flex flex-wrap items-center gap-2">
			<Button>Default</Button>
			<Button variant="secondary">Secondary</Button>
			<Button variant="outline">Outline</Button>
			<Button variant="ghost">Ghost</Button>
			<Button variant="destructive">Destructive</Button>
			<Button variant="success">Success</Button>
			<Button variant="link">Link</Button>
			<Button size="sm">Small</Button>
			<Button size="lg" pill={true}>Large pill</Button>
			<Button disabled={true}>Disabled</Button>
		</div>
	);
}
