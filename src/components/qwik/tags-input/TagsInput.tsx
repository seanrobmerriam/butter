import { addTag } from "./tags";
import {
  $,
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type QRL,
  component$,
  sync$,
  useComputed$,
  useSignal,
} from "@qwik.dev/core";

export interface TagsInputProps {
  /** Form field name — a hidden input carries each tag. */
  name?: string;
  /** Initial tags, when `v-model:value` isn't bound. */
  defaultValue?: string[];
  placeholder?: string;
  /** Maximum number of tags */
  max?: number;
  disabled?: boolean;
}

export interface TagsInputModels {
  value?: string[];
  onValueChange$?: QRL<(value: string[]) => void>;
}

export default component$<
  TagsInputProps &
    TagsInputModels &
    Omit<
      PropsOf<"div">,
      | "name"
      | "defaultValue"
      | "placeholder"
      | "max"
      | "disabled"
      | "value"
      | "onValueChange$"
      | "class"
      | "style"
    > & { class?: ClassList; style?: CSSProperties }
>(
  ({
    name,
    defaultValue = [],
    placeholder = "Add tag…",
    max,
    disabled = false,
    value: valueProp,
    onValueChange$,
    class: className,
    style,
    onClick$,
    ...attributes
  }) => {
    const valueLocal = useSignal<string[]>();
    const value = useComputed$(() => (valueProp === undefined ? valueLocal.value : valueProp));

    const setValue = $(async (next: string[]) => {
      if (valueProp === undefined) valueLocal.value = next;
      await onValueChange$?.(next);
    });

    const draft = useSignal("");
    const field = useSignal<HTMLInputElement>();
    const tags = useComputed$(() => value.value ?? defaultValue);
    const full = useComputed$(() => max !== undefined && tags.value.length >= max);

    const commit = $(async () => {
      const next = addTag(tags.value, draft.value, max);
      if (next !== tags.value) await setValue(next);
      draft.value = "";
    });

    const onKeydown = $(async (event: KeyboardEvent) => {
      if (event.key === "Enter" || event.key === ",") await commit();
      else if (event.key === "Backspace" && draft.value === "" && tags.value.length > 0)
        await setValue(tags.value.slice(0, -1));
    });

    const currentDraft = draft.value;

    return (
      <div
        role="presentation"
        class={[
          "flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-md border border-input bg-transparent px-2 py-1.5 text-sm",
          "transition duration-300 ease-in-out",
          "focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/5",
          "aria-invalid:border-destructive",
          disabled ? "pointer-events-none cursor-not-allowed bg-input/50 opacity-50" : null,
          className,
        ]}
        data-tags-input="true"
        onClick$={[$(() => field.value?.focus()), onClick$]}
        style={style}
        {...attributes}
      >
        {tags.value.map((tag, index) => (
          <span
            key={tag}
            class="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
            data-tags-input-tag="true"
          >
            <span>{tag}</span>
            <button
              type="button"
              class="inline-flex items-center justify-center rounded-sm text-secondary-foreground/70 transition-colors hover:text-secondary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`Remove ${tag}`}
              onClick$={() => {
                async function remove(index: number) {
                  await setValue(tags.value.filter((_, i) => i !== index));
                  field.value?.focus();
                }

                void remove(index);
              }}
            >
              <svg
                class="size-3"
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
            {name ? <input type="hidden" name={name} value={tag} /> : null}
          </span>
        ))}
        <input
          ref={field}
          type="text"
          class="min-w-24 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          placeholder={full.value ? "" : placeholder}
          disabled={disabled || full.value}
          data-tags-input-field="true"
          value={currentDraft}
          onInput$={(_, element) => (draft.value = element.value)}
          onKeyDown$={[
            sync$((event: KeyboardEvent) => {
              if (event.key === "Enter" || event.key === ",") event.preventDefault();
            }),
            $(async (event: KeyboardEvent) => {
              await onKeydown(event);
            }),
          ]}
          onBlur$={() => commit()}
        />
      </div>
    );
  },
);
//# sourceMappingURL=TagsInput.tsx.map
