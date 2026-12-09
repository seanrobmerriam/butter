import { wireFieldControl } from "./field-control";
import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  type ReadonlySignal,
  type Signal,
  Slot,
  component$,
  createContextId,
  useComputed$,
  useContextProvider,
  useId,
  useSignal,
  useVisibleTask$,
} from "@qwik.dev/core";

export interface FieldProps {
  /** Marks the field invalid: sets aria-invalid on the control and shows FieldError. */
  invalid?: boolean;
}

export interface FieldIds {
  control: string;
  description: string;
  error: string;
}

export const FieldIdsKey = createContextId<FieldIds>("astroaccess.field.ids");
export const FieldInvalidKey = createContextId<ReadonlySignal<boolean>>(
  "astroaccess.field.invalid",
);

export default component$<
  FieldProps &
    Omit<PropsOf<"div">, "invalid" | "class" | "style" | "ref"> & {
      class?: ClassList;
      style?: CSSProperties;
      ref?: Signal<Element | undefined>;
    }
>(({ invalid = false, class: className, style, ref, ...attributes }) => {
  const root = useSignal<HTMLDivElement>();
  const id = "uf-id-" + useId();
  const ids: FieldIds = {
    control: `${id}-control`,
    description: `${id}-description`,
    error: `${id}-error`,
  };
  const isInvalid = useComputed$(() => invalid);

  useContextProvider(FieldIdsKey, ids);

  useContextProvider(FieldInvalidKey, isInvalid);

  useVisibleTask$(
    () => {
      if (root.value) wireFieldControl(root.value ?? null, ids, invalid);
    },
    { strategy: "document-ready" },
  );

  const previousInvalid = useSignal(() => invalid);
  useVisibleTask$(
    ({ track }) => {
      const value = track(() => invalid);
      if (Object.is(value, previousInvalid.value)) return;
      previousInvalid.value = value;
      if (root.value) wireFieldControl(root.value ?? null, ids, value);
    },
    { strategy: "document-ready" },
  );

  return (
    <div
      ref={(element) => {
        root.value = element;
        if (ref) ref.value = element;
      }}
      class={["grid gap-2", className]}
      data-field="true"
      data-invalid={isInvalid.value ? "true" : undefined}
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=Field.tsx.map
