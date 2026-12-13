import HugeIcon from "../icon/HugeIcon";
import { ArrowRight01Icon } from "../icon/icons";
import type { ComponentPropsWithRef, ReactNode } from "react";

export interface BreadcrumbItemData {
  label: string;
  /** Links the item; the last item is the current page and never links. */
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItemData[];
}

export interface BreadcrumbSlots {
  renderItem?: (props: { item: BreadcrumbItemData; index: number; current: boolean }) => ReactNode;
  separator?: ReactNode;
}

export type BreadcrumbAttributes = Omit<
  ComponentPropsWithRef<"nav">,
  "items" | "renderItem" | "separator" | "children"
>;

export default function Breadcrumb({
  items,
  renderItem,
  separator,
  className,
  style,
  ...attributes
}: BreadcrumbProps & BreadcrumbSlots & BreadcrumbAttributes) {
  return (
    <nav aria-label="breadcrumb" className={className} style={style} {...attributes}>
      <ol className="flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground sm:gap-2.5">
        {items.map((item, index) => (
          <li key={index} className="inline-flex items-center gap-1.5">
            {index > 0 ? (
              <span role="presentation" aria-hidden="true" className={"[&>svg]:size-3.5"}>
                {separator ?? <HugeIcon icon={ArrowRight01Icon} />}
              </span>
            ) : null}
            {renderItem?.({ item, index, current: index === items.length - 1 }) ??
              (index === items.length - 1 ? (
                <span
                  key={0}
                  role="link"
                  aria-disabled="true"
                  aria-current="page"
                  className="font-normal text-foreground"
                >
                  {item.label}
                </span>
              ) : item.href ? (
                <a key={1} href={item.href} className="transition-colors hover:text-foreground">
                  {item.label}
                </a>
              ) : (
                <span key={2}>{item.label}</span>
              ))}
          </li>
        ))}
      </ol>
    </nav>
  );
}
//# sourceMappingURL=Breadcrumb.tsx.map
