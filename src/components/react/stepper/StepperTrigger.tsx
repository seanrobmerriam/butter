import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import HugeIcon from "../icon/HugeIcon";
import { Link02Icon } from "../icon/icons";
import { type StepperState, StepperStateKey } from "./Stepper";
import { StepperItemStepKey } from "./StepperItem";
import { stepLabel, stepState } from "./steps";
import {
  type ComponentPropsWithoutRef,
  type DOMAttributes,
  type ReactNode,
  type Ref,
  use,
  useMemo,
} from "react";

export interface StepperTriggerProps {
  /** Renders the trigger as a link. */
  href?: string;
}

export interface StepperTriggerSlots {
  children?: ReactNode;
}

export type StepperTriggerAttributes = Omit<
  ComponentPropsWithoutRef<"a"> & ComponentPropsWithoutRef<"button">,
  "href" | "children" | keyof DOMAttributes<HTMLAnchorElement | HTMLButtonElement>
> &
  Omit<
    DOMAttributes<HTMLAnchorElement | HTMLButtonElement>,
    "children" | "dangerouslySetInnerHTML"
  > & { ref?: Ref<HTMLAnchorElement | HTMLButtonElement> };

export default function StepperTrigger({
  href,
  children,
  className,
  style,
  ref,
  ...attributes
}: StepperTriggerProps & StepperTriggerSlots & StepperTriggerAttributes) {
  const initial = useMemo(
    (): StepperState => ({ active: 0, total: 0, reached: 0, linear: false }),
    [],
  );
  const stepper = use(StepperStateKey) ?? refObject(initial);
  const step = use(StepperItemStepKey) ?? 0;
  const state = useMemo(() => stepState(step, stepper.value.active), [step, stepper]);
  const locked = useMemo(
    () => stepper.value.linear && step > stepper.value.reached,
    [stepper, step],
  );

  const rootRef = useMemo(() => mergeRefs(ref), [ref]);

  const Tag = href ? "a" : "button";

  return (
    <Tag
      href={Tag === "a" ? href : undefined}
      type={href ? undefined : "button"}
      data-stepper-trigger="true"
      aria-label={stepLabel(step, stepper.value.total, state)}
      aria-disabled={locked ? "true" : undefined}
      className={cx(
        "group relative inline-flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-medium transition-colors bg-muted text-muted-foreground [[data-state=completed]_&]:bg-primary [[data-state=completed]_&]:text-primary-foreground [[data-state=active]_&]:bg-primary [[data-state=active]_&]:text-primary-foreground [[data-state=upcoming]_&]:bg-muted [[data-state=upcoming]_&]:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
        className,
      )}
      style={style}
      ref={rootRef}
      {...attributes}
    >
      {href ? (
        <>
          <span className="transition-opacity group-hover:opacity-0">{children}</span>
          <HugeIcon
            icon={Link02Icon}
            className="absolute size-4 opacity-0 transition-opacity group-hover:opacity-100"
          />
        </>
      ) : (
        children
      )}
    </Tag>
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
//# sourceMappingURL=StepperTrigger.tsx.map
