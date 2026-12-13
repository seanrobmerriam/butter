import Badge from "../src/badge/Badge.uf.tsx";

/**
 * Badge variants.
 * @category Badge
 */
export default function Badges() {
	return (
		<div class="flex flex-wrap gap-2">
			<Badge>Default</Badge>
			<Badge variant="secondary">Secondary</Badge>
			<Badge variant="outline">Outline</Badge>
			<Badge variant="destructive">Destructive</Badge>
			<Badge variant="success">Success</Badge>
			<Badge variant="warning">Warning</Badge>
		</div>
	);
}
