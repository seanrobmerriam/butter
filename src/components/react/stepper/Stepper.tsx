import { cx } from "../_unframework/cx";
import { mergeRefs } from "../_unframework/mergeRefs";
import { ownParts, ownTarget } from "../lib/dom";
import {
  type ComponentPropsWithRef,
  type MouseEvent,
  type ReactNode,
  createContext,
  useEffect,
  useEffectEvent,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export interface StepperState {
  /** The active step, from 0. */
  active: number;
  /** How many steps there are. */
  total: number;
  /** The furthest step reached, in linear mode; the steps past it are locked. */
  reached: number;
  linear: boolean;
}

export interface StepperProps {
  orientation?: "horizontal" | "vertical";
  /**
   * Gate navigation: steps beyond the furthest step reached so far can't be
   * clicked. Advance by setting `v-model:step` (from a Next button) instead.
   */
  linear?: boolean;
}

export interface StepperModels {
  step?: number;
  onStepChange?: (value: number) => void;
}

export interface StepperSlots {
  children?: ReactNode;
}

export type StepperAttributes = Omit<
  ComponentPropsWithRef<"div">,
  "orientation" | "linear" | "step" | "onStepChange" | "children"
>;

const scope = "[data-stepper]";

export const StepperStateKey = createContext<{ readonly value: StepperState } | undefined>(
  undefined,
);

export default function Stepper({
  orientation = "horizontal",
  linear = false,
  step: stepProp,
  onStepChange,
  children,
  className,
  style,
  ref,
  ...attributes
}: StepperProps & StepperModels & StepperSlots & StepperAttributes) {
  const [localStep, setLocalStep] = useState<{ value: number }>({ value: 0 });
  const step = stepProp === undefined ? localStep.value : stepProp;
  const stepRef = useRef(step);

  useLayoutEffect(() => {
    stepRef.current = step;
  });

  const root = useRef<HTMLDivElement>(null);
  const [total, setTotal] = useState(0);
  const totalRef = useRef(total);
  const [reached, setReached] = useState(step);
  const reachedRef = useRef(reached);
  const state = useMemo(
    (): StepperState => ({ active: step, total: total, reached: reached, linear }),
    [step, total, reached, linear],
  );
  const stepperStateValue = refObject(state);

  const onMount = useEffectEvent(() => {
    totalRef.current = ownParts(root.current, "[data-stepper-item]", scope).length;
    setTotal(totalRef.current);
  });
  useEffect(() => {
    onMount();
  }, []);

  const previousStep = useRef(step);
  const onStepChange_1 = useEffectEvent((next: typeof step) => {
    reachedRef.current = Math.max(reachedRef.current, next);
    setReached(reachedRef.current);
  });
  useEffect(() => {
    const previous = previousStep.current;
    if (Object.is(previous, step)) return;
    previousStep.current = step;
    onStepChange_1(step);
  }, [step]);

  function onClick(event: MouseEvent) {
    const trigger = ownTarget(event.target, event.currentTarget, "[data-stepper-trigger]", scope);
    const item = trigger?.closest<HTMLElement>("[data-stepper-item]");
    const next = Number(item?.dataset["step"] ?? "-1");
    if (next < 0 || (linear && next > reachedRef.current)) return;
    stepRef.current = next;
    setLocalStep({ value: stepRef.current });
    onStepChange?.(stepRef.current);
  }

  const rootRef = useMemo(() => mergeRefs(root, ref), [root, ref]);

  return (
    <StepperStateKey value={stepperStateValue}>
      <div
        ref={rootRef}
        className={cx(
          "stepper flex",
          orientation === "horizontal" ? "w-full flex-row items-center" : "flex-col",
          className,
        )}
        data-stepper="true"
        data-orientation={orientation}
        data-active-step={step}
        data-linear={linear ? "true" : undefined}
        aria-label="Progress"
        style={style}
        {...attributes}
      >
        <nav role="presentation" className="contents" onClick={(event) => onClick(event)}>
          {children}
        </nav>
      </div>
    </StepperStateKey>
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
//# sourceMappingURL=Stepper.tsx.map
