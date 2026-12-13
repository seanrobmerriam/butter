import HugeIcon from "../icon/HugeIcon";
import { ArrowLeft01Icon } from "../icon/icons";
import { type CSSProperties, type ClassList, type PropsOf, Slot, component$ } from "@qwik.dev/core";

export interface PaginationPreviousProps {
  /** Renders an anchor when set, a button otherwise (matches Button). */
  href?: string;
}

export default component$<
  PaginationPreviousProps &
    Omit<PropsOf<"a"> & PropsOf<"button">, "href" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ href, class: className, style, ...attributes }) => {
  const Tag = href ? "a" : "button";

  return (
    <>
      <Tag
        href={Tag === "a" ? href : undefined}
        type={href ? undefined : "button"}
        aria-label="Go to previous page"
        class={[
          "inline-flex items-center justify-center gap-1 pl-2.5 pr-4 h-9 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 hover:bg-accent hover:text-accent-foreground",
          className,
        ]}
        style={style}
        {...attributes}
      >
        <HugeIcon icon={ArrowLeft01Icon} class={["size-4"]} />
        <span>
          <Slot>Previous</Slot>
        </span>
      </Tag>
    </>
  );
});
//# sourceMappingURL=PaginationPrevious.tsx.map
