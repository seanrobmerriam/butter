import { KeyedFor } from "../_unframework/KeyedFor";
import HugeIcon from "../icon/HugeIcon";
import { ArrowRight01Icon } from "../icon/icons";
import { type ComponentProps, type JSX, Match, Show, Switch, splitProps } from "solid-js";

export interface BreadcrumbItemData {
  label: string;
  /** Links the item; the last item is the current page and never links. */
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItemData[];
}

export interface BreadcrumbSlots {
  item?: (props: { item: BreadcrumbItemData; index: number; current: boolean }) => JSX.Element;
  separator?: JSX.Element;
}

export default function Breadcrumb(
  props: BreadcrumbProps &
    BreadcrumbSlots &
    Omit<ComponentProps<"nav">, "items" | "item" | "separator" | "style"> & {
      style?: JSX.CSSProperties;
    },
) {
  const [, others] = splitProps(props, ["items", "item", "separator"]);

  return (
    <nav aria-label="breadcrumb" {...others}>
      <ol class="flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground sm:gap-2.5">
        <KeyedFor each={props.items} by={(item, index) => index}>
          {(item) => (
            <li class="inline-flex items-center gap-1.5">
              <Show when={item.index > 0}>
                <span role="presentation" aria-hidden="true" class={"[&>svg]:size-3.5"}>
                  {props.separator ?? <HugeIcon icon={ArrowRight01Icon} />}
                </span>
              </Show>
              {props.item?.({
                item: item.value,
                index: item.index,
                current: item.index === props.items.length - 1,
              }) ?? (
                <Switch>
                  <Match when={item.index === props.items.length - 1}>
                    <span
                      role="link"
                      aria-disabled="true"
                      aria-current="page"
                      class="font-normal text-foreground"
                    >
                      {item.value.label}
                    </span>
                  </Match>
                  <Match
                    when={
                      item.index === props.items.length - 1
                        ? undefined
                        : item.value.href
                          ? { href: item.value.href, item: item.value }
                          : undefined
                    }
                  >
                    {(narrowed) => (
                      <a href={narrowed().href} class="transition-colors hover:text-foreground">
                        {narrowed().item.label}
                      </a>
                    )}
                  </Match>
                  <Match
                    when={
                      item.index === props.items.length - 1
                        ? undefined
                        : item.value.href
                          ? undefined
                          : { item: item.value }
                    }
                  >
                    {(narrowed) => <span>{narrowed().item.label}</span>}
                  </Match>
                </Switch>
              )}
            </li>
          )}
        </KeyedFor>
      </ol>
    </nav>
  );
}
//# sourceMappingURL=Breadcrumb.tsx.map
