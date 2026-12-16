import Combobox from "../src/combobox/Combobox.uf.tsx";

/**
 * Searchable select.
 * @category Combobox
 */
export default function ComboboxBasic() {
	return (
		<div class="h-96 w-72">
			<Combobox
				clearable={true}
				groups={[
					{
						heading: "Frameworks",
						options: [
							{ value: "astro", label: "Astro" },
							{ value: "react", label: "React" },
							{ value: "vue", label: "Vue", description: "The progressive framework" },
							{ value: "svelte", label: "Svelte" },
						],
					},
				]}
			/>
		</div>
	);
}
