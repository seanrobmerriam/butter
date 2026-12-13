import Tree from "../src/tree/Tree.uf.tsx";

/**
 * Click or use the arrows; Right opens, Left closes.
 * @category Tree
 */
export default function TreeBasic() {
	return (
		<Tree
			class="w-64"
			defaultExpanded={["src"]}
			nodes={[
				{
					id: "src",
					label: "src",
					children: [
						{ id: "app", label: "App.tsx" },
						{ id: "components", label: "components", children: [{ id: "button", label: "Button.tsx" }] },
					],
				},
				{ id: "readme", label: "README.md" },
			]}
		/>
	);
}
