import { cx } from "../_unframework/cx";
import { addTag } from "./tags";
import {
  type ComponentPropsWithRef,
  type KeyboardEvent,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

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
  onValueChange?: (value: string[] | undefined) => void;
}

export type TagsInputAttributes = Omit<
  ComponentPropsWithRef<"div">,
  | "name"
  | "defaultValue"
  | "placeholder"
  | "max"
  | "disabled"
  | "value"
  | "onValueChange"
  | "children"
>;

export default function TagsInput({
  name,
  defaultValue = [],
  placeholder = "Add tag…",
  max,
  disabled = false,
  value: valueProp,
  onValueChange,
  className,
  style,
  onClick,
  ...attributes
}: TagsInputProps & TagsInputModels & TagsInputAttributes) {
  const [localValue, setLocalValue] = useState<{ value: string[] | undefined }>({
    value: undefined,
  });
  const value = valueProp === undefined ? localValue.value : valueProp;
  const valueRef = useRef(value);

  useLayoutEffect(() => {
    valueRef.current = value;
  });

  const [draft, setDraft] = useState("");
  const draftRef = useRef(draft);
  const field = useRef<HTMLInputElement>(null);
  const tags = useMemo(() => value ?? defaultValue, [value, defaultValue]);

  function currentTags() {
    return valueRef.current ?? defaultValue;
  }

  const full = useMemo(() => max !== undefined && tags.length >= max, [max, tags]);

  function commit() {
    const next = addTag(currentTags(), draftRef.current, max);
    if (next !== currentTags()) {
      valueRef.current = next;
      setLocalValue({ value: valueRef.current });
      onValueChange?.(valueRef.current);
    }
    draftRef.current = "";
    setDraft(draftRef.current);
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === "Enter" || event.key === ",") commit();
    else if (event.key === "Backspace" && draftRef.current === "" && currentTags().length > 0) {
      valueRef.current = currentTags().slice(0, -1);
      setLocalValue({ value: valueRef.current });
      onValueChange?.(valueRef.current);
    }
  }

  function remove(index: number) {
    valueRef.current = currentTags().filter((_, i) => i !== index);
    setLocalValue({ value: valueRef.current });
    onValueChange?.(valueRef.current);
    field.current?.focus();
  }

  return (
    <div
      role="presentation"
      className={cx(
        "flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-md border border-input bg-transparent px-2 py-1.5 text-sm",
        "transition duration-300 ease-in-out",
        "focus-within:border-primary focus-within:ring-[3px] focus-within:ring-primary/5",
        "aria-invalid:border-destructive",
        disabled ? "pointer-events-none cursor-not-allowed bg-input/50 opacity-50" : null,
        className,
      )}
      data-tags-input="true"
      onClick={(event) => {
        field.current?.focus();
        onClick?.(event);
      }}
      style={style}
      {...attributes}
    >
      {tags.map((tag, index) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground"
          data-tags-input-tag="true"
        >
          <span>{tag}</span>
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-sm text-secondary-foreground/70 transition-colors hover:text-secondary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`Remove ${tag}`}
            onClick={() => remove(index)}
          >
            <svg
              className="size-3"
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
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
        className="min-w-24 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        placeholder={full ? "" : placeholder}
        disabled={disabled || full}
        data-tags-input-field="true"
        value={draft}
        onChange={(event) => {
          draftRef.current = event.target.value;
          setDraft(draftRef.current);
        }}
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
