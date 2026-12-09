import { KeyedFor } from "../_unframework/KeyedFor";
import { cx } from "../_unframework/cx";
import { addTag } from "./tags";
import {
  type ComponentProps,
  type JSX,
  Show,
  createMemo,
  createSignal,
  mergeProps,
  onCleanup,
  splitProps,
} from "solid-js";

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
  onValueChange?: (value: string[]) => void;
}

export default function TagsInput(
  rawProps: TagsInputProps &
    TagsInputModels &
    Omit<
      ComponentProps<"div">,
      "name" | "defaultValue" | "placeholder" | "max" | "disabled" | "value" | "style" | "onClick"
    > & {
      style?: JSX.CSSProperties;
      onClick?: Extract<ComponentProps<"div">["onClick"], (event: never) => void>;
    },
) {
  const defaults: Required<Pick<TagsInputProps, "defaultValue" | "placeholder" | "disabled">> = {
    defaultValue: [],
    placeholder: "Add tag…",
    disabled: false,
  };
  const props = mergeProps(defaults, rawProps);
  const [, others] = splitProps(props, [
    "name",
    "defaultValue",
    "placeholder",
    "max",
    "disabled",
    "value",
    "onValueChange",
    "class",
    "onClick",
  ]);

  const [localValue, setLocalValue] = createSignal<string[]>();
  const value = () => (props.value === undefined ? localValue() : props.value);

  function setValue(next: string[]) {
    setLocalValue(next);
    props.onValueChange?.(next);
  }

  const [draft, setDraft] = createSignal("");
  let field: HTMLInputElement | null = null;
  const tags = createMemo(() => value() ?? props.defaultValue);
  const full = createMemo(() => props.max !== undefined && tags().length >= props.max);

  function commit() {
    const next = addTag(tags(), draft(), props.max);
    if (next !== tags()) setValue(next);
    setDraft("");
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === "Enter" || event.key === ",") commit();
    else if (event.key === "Backspace" && draft() === "" && tags().length > 0)
      setValue(tags().slice(0, -1));
  }

  function remove(index: number) {
    setValue(tags().filter((_, i) => i !== index));
    field?.focus();
  }

  return (
    <div
      role="presentation"
      class={cx(
        "flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-md border border-input bg-transparent px-2 py-1.5 text-sm",
        "transition duration-300 ease-in-out",
        "focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/5",
        "aria-invalid:border-destructive",
        props.disabled ? "pointer-events-none cursor-not-allowed bg-input/50 opacity-50" : null,
        props.class,
      )}
      data-tags-input="true"
      onClick={(event) => {
        field?.focus();
        props.onClick?.(event);
      }}
      {...others}
    >
      <KeyedFor each={tags()} by={(tag) => tag}>
        {(tag) => (
          <span
            class="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
            data-tags-input-tag="true"
          >
            <span>{tag.value}</span>
            <button
              type="button"
              class="inline-flex items-center justify-center rounded-sm text-secondary-foreground/70 transition-colors hover:text-secondary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`Remove ${tag.value}`}
              onClick={() => remove(tag.index)}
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
            <Show when={props.name}>
              {(name) => <input type="hidden" name={name()} value={tag.value} />}
            </Show>
          </span>
        )}
      </KeyedFor>
      <input
        ref={(element) => {
          field = element;
          onCleanup(() => {
            field = null;
          });
        }}
        type="text"
        class="min-w-24 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        placeholder={full() ? "" : props.placeholder}
        disabled={props.disabled || full()}
        data-tags-input-field="true"
        value={draft()}
        onInput={(event_1) => setDraft(event_1.currentTarget.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === ",") event.preventDefault();
          onKeydown(event);
        }}
        onBlur={() => commit()}
      />
    </div>
  );
}
//# sourceMappingURL=TagsInput.tsx.map
