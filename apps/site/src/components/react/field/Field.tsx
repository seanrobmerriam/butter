import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import { wireFieldControl } from "./field-control";
import {
  type ComponentPropsWithRef,
  type ReactNode,
  createContext,
  useEffect,
  useEffectEvent,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";

export interface FieldProps {
  /** Marks the field invalid: sets aria-invalid on the control and shows FieldError. */
  invalid?: boolean;
}

export interface FieldIds {
  control: string;
  description: string;
  error: string;
}

export interface FieldSlots {
  children?: ReactNode;
}

export type FieldAttributes = Omit<ComponentPropsWithRef<"div">, "invalid" | "children">;

export const FieldIdsKey = createContext<FieldIds | undefined>(undefined);

export const FieldInvalidKey = createContext<{ readonly value: boolean } | undefined>(undefined);

export default function Field({
  invalid = false,
  children,
  className,
  style,
  ref,
  ...attributes
}: FieldProps & FieldSlots & FieldAttributes) {
  const root = useRef<HTMLDivElement>(null);
  const id = `uf-id-${useId()}`;
  const [ids] = useState<FieldIds>({
    control: `${id}-control`,
    description: `${id}-description`,
    error: `${id}-error`,
  });
  const isInvalid = useMemo(() => invalid, [invalid]);
  const [fieldIdsValue] = useState(ids);
  const fieldInvalidValue = refObject(isInvalid);

  const onMount = useEffectEvent(() => {
    if (root.current) wireFieldControl(root.current, ids, invalid);
  });
  useEffect(() => {
    onMount();
  }, []);

  const previousInvalid = useRef(invalid);
  const onInvalidChange = useEffectEvent((value: typeof invalid) => {
    if (root.current) wireFieldControl(root.current, ids, value);
  });
  useEffect(() => {
    const previous = previousInvalid.current;
    if (Object.is(previous, invalid)) return;
    previousInvalid.current = invalid;
    onInvalidChange(invalid);
  }, [invalid]);

  const rootRef = useMemo(() => mergeRefs(root, ref), [root, ref]);

  return (
    <FieldIdsKey value={fieldIdsValue}>
      <FieldInvalidKey value={fieldInvalidValue}>
        <div
          ref={rootRef}
          className={cx("grid gap-2", className)}
          data-field="true"
          data-invalid={isInvalid ? "true" : undefined}
          style={style}
          {...attributes}
        >
          {children}
        </div>
      </FieldInvalidKey>
    </FieldIdsKey>
  );
}

/** A provided ref as its consumers read it: a `value` getter over the state. */
function refObject<T>(value: T): { readonly value: T } {
  return {
    get value() {
      return value;
    },
  };
}
//# sourceMappingURL=Field.tsx.map
