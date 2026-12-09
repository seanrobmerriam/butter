import HugeIcon from "../icon/HugeIcon";
import { ArrowRight01Icon } from "../icon/icons";
import {
  type CSSProperties,
  type ClassList,
  type JSXOutput,
  type PropsOf,
  type QRL,
  component$,
} from "@qwik.dev/core";

export interface BreadcrumbItemData {
  label: string;
  /** Links the item; the last item is the current page and never links. */
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItemData[];
}

export interface BreadcrumbSlots {
  item$?: QRL<(props: { item: BreadcrumbItemData; index: number; current: boolean }) => JSXOutput>;
  separator$?: QRL<() => JSXOutput>;
}

export default component$<
  BreadcrumbProps &
    BreadcrumbSlots &
    Omit<PropsOf<"nav">, "items" | "item$" | "separator$" | "class" | "style"> & {
      class?: ClassList;
      style?: CSSProperties;
    }
>(({ items, separator$, item$, class: className, style, ...attributes }) => {
  return (
    <nav aria-label="breadcrumb" class={className} style={style} {...attributes}>
      <ol class="flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground sm:gap-2.5">
        {items.map((item, index) => (
          <li key={index} class="inline-flex items-center gap-1.5">
            <>
              {index > 0 ? (
                <span role="presentation" aria-hidden="true" class={"[&>svg]:size-3.5"}>
                  {separator$?.() ?? <HugeIcon icon={ArrowRight01Icon} />}
                </span>
              ) : null}
            </>
            {item$?.({ item, index, current: index === items.length - 1 }) ??
              (index === items.length - 1 ? (
                <span
                  role="link"
                  aria-disabled="true"
                  aria-current="page"
                  class="font-normal text-foreground"
                >
                  {item.label}
                </span>
              ) : item.href ? (
                <a href={item.href} class="transition-colors hover:text-foreground">
                  {item.label}
                </a>
              ) : (
                <span>{item.label}</span>
              ))}
          </li>
        ))}
      </ol>
    </nav>
  );
});
//# sourceMappingURL=Breadcrumb.tsx.map
