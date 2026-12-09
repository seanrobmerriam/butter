import {
  type CSSProperties,
  type ClassList,
  type PropsOf,
  Slot,
  component$,
  useStyles$,
} from "@qwik.dev/core";
import styles from "./InputGroup.uf.tsx.css?inline";

export type InputGroupLayout = "inline" | "block";

export interface InputGroupProps {
  /** `inline` lays the parts out in a row (for InputGroupInput), `block` in a column (for InputGroupTextarea). */
  layout?: InputGroupLayout;
}

export default component$<
  InputGroupProps &
    Omit<PropsOf<"div">, "layout" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ layout = "inline", class: className, style, ...attributes }) => {
  useStyles$(styles);

  return (
    <div
      class={[
        "relative flex min-w-0 rounded-md border border-input bg-background",
        layout === "inline" ? "flex-row items-stretch" : "flex-col",
        className,
      ]}
      data-input-group="true"
      data-layout={layout}
      data-uf-7301953d=""
      style={style}
      {...attributes}
    >
      <Slot />
    </div>
  );
});
//# sourceMappingURL=InputGroup.tsx.map
