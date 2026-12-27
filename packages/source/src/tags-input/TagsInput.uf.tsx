import { computed, defineModel, defineOptions, ref, useTemplateRef } from "@uxfront/unframework";
import HugeIcon from "../icon/HugeIcon.uf.tsx";
import { Cancel01Icon } from "../icon/icons";
import { addTags, removeClasses, rootSizes, tagClasses, type TagsInputSize } from "./tags";

export interface TagsInputProps {
	/** Form field name — a hidden input carries each tag. */
	name?: string;
	/** Initial tags, when `v-model:value` isn't bound. */
	defaultValue?: string[];
	placeholder?: string;
	/** Maximum number of tags */
	max?: number;
	disabled?: boolean;
	/** Height, padding and text size, matching Input's. */
	size?: TagsInputSize;
}

/**
 * Text that turns into tags on Enter, a comma or leaving the field (`v-model:value`); a pasted
 * comma-separated list becomes several. Backspace in the empty field removes the last tag;
 * duplicates (ignoring case) are skipped. Attributes such as `id` and `aria-label` go to the text
 * field, so a label names it.
 */
export default function TagsInput({
	name,
	defaultValue = [],
	placeholder = "Add tag…",
	max,
	disabled = false,
	size = "default",
	...rest
}: TagsInputProps) {
	defineOptions({ inheritAttrs: false });
	const value = defineModel<string[]>("value");
	const draft = ref("");
	const field = useTemplateRef<HTMLInputElement>();
	const tags = computed(() => value.value ?? defaultValue);
	const full = computed(() => max !== undefined && tags.value.length >= max);

	function commit() {
		const next = addTags(tags.value, draft.value, max);
		if (next !== tags.value) value.value = next;
		draft.value = "";
	}

	function onKeydown(event: KeyboardEvent) {
		if (event.key === "Enter" || event.key === ",") commit();
		else if (event.key === "Backspace" && draft.value === "" && tags.value.length > 0) value.value = tags.value.slice(0, -1);
	}

	function remove(index: number) {
		value.value = tags.value.filter((_, i) => i !== index);
		field.value?.focus();
	}

	return (
		<div
			role="presentation"
			class={[
				"flex w-full cursor-text flex-wrap items-center rounded-md border border-input bg-transparent",
				"transition-[border-color,box-shadow] duration-200 ease-in-out motion-reduce:transition-none",
				"focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/30",
				"has-[[aria-invalid=true]]:border-destructive-foreground",
				rootSizes[size],
				disabled ? "pointer-events-none cursor-not-allowed bg-input/50 opacity-50" : null,
			]}
			data-slot="tags-input"
			data-size={size}
			data-disabled={disabled ? "" : undefined}
			data-max={max}
			data-name={name}
			onClick={() => field.value?.focus()}
		>
			{tags.value.map((tag, index) => (
				<span key={tag} class={tagClasses} data-slot="tags-input-tag">
					<span>{tag}</span>
					<button type="button" class={removeClasses} aria-label={`Remove ${tag}`} onClick={() => remove(index)}>
						<HugeIcon icon={Cancel01Icon} />
					</button>
					{name ? <input type="hidden" name={name} value={tag} /> : null}
				</span>
			))}
			<input
				ref={field}
				type="text"
				class="min-w-24 flex-1 bg-transparent outline-none placeholder:text-muted-foreground"
				placeholder={full.value ? "" : placeholder}
				disabled={disabled}
				data-slot="tags-input-field"
				v-model={draft.value}
				onKeydown={(event) => {
					if (event.key === "Enter" || event.key === ",") event.preventDefault();
					onKeydown(event);
				}}
				onBlur={() => commit()}
				{...rest}
			/>
		</div>
	);
}
