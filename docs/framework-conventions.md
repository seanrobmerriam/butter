---
title: Use
description: How the shared component API maps onto each framework's props, two-way bindings, events and slots.
sidebar:
  order: 3
---

Every Butter UI component is generated from one source into seven frameworks:
Astro, React, Vue, Svelte, Solid, Qwik and Angular. The API is the same
everywhere, so each component page documents it once. This page shows how that
API is spelled in your framework.

## Importing

Each framework has its own package, which exports every component by name:

```text
@butterui/astro  @butterui/react  @butterui/vue  @butterui/svelte
@butterui/solid  @butterui/qwik   @butterui/angular
```

The examples in these docs import from `@butterui/<framework>`. `toast()` has
its own entry, `@butterui/<framework>/toast`, and icon data comes from
`@hugeicons/core-free-icons`.

## Props

Props have the same names in every framework. In Angular they're inputs on the
component's element, whose selector is the component's name in kebab case with
a `uf-` prefix: `Button` is `<uf-button>`, `AlertDialogTitle` is
`<uf-alert-dialog-title>`.

:::note
In Angular, an attribute that isn't one of the component's inputs (such as
`aria-label` or `id`) would land on the host element, which only wraps the
component. Pass such attributes with `[ufAttributes]` so they reach the
rendered element: `[ufAttributes]="{ 'aria-label': 'Close' }"`. Listeners for
events that don't bubble go in `[ufListeners]` the same way.
:::

## Models

A model is a value the component can change, like a checkbox's `checked` or
a dialog's `open`. Each component page lists its models. Bind one to read and
control the value; leave it unbound and the component keeps its own state.
Many components also take a `defaultValue` prop to set that state's starting
value.

Using the `checked` model of `Checkbox` as an example:

:::frameworks
**React**

```tsx
const [checked, setChecked] = useState(false);

<Checkbox checked={checked} onCheckedChange={setChecked} />;
```

The callback is `on` + the model's name + `Change`.

**Vue**

```vue
<Checkbox v-model:checked="checked" />
```

**Svelte**

```svelte
<Checkbox bind:checked />
```

**Solid**

```tsx
const [checked, setChecked] = createSignal(false);

<Checkbox checked={checked()} onCheckedChange={setChecked} />;
```

The callback is `on` + the model's name + `Change`.

**Qwik**

```tsx
const checked = useSignal(false);

<Checkbox checked={checked.value} onCheckedChange$={(value) => (checked.value = value)} />;
```

The callback is `on` + the model's name + `Change$`.

**Angular**

```html
<uf-checkbox [(checked)]="checked" />
```

**Astro**

```astro
<Checkbox checked />
```

Astro components render on the server, so a model is just the initial value.

:::

## Events

Events are listed by name on each component page, such as Table's `sort`.

| Framework | Syntax |
| --- | --- |
| React, Solid | `onSort={(sort) => …}` |
| Vue | `@sort="(sort) => …"` |
| Svelte | `onsort={(sort) => …}` |
| Qwik | `onSort$={(sort) => …}` |
| Angular | `(sort)="handleSort($event)"` |
| Astro | DOM events, where available; see [Astro](#astro). |

In Angular, Command's `select` is `(ufSelect)`, because `select` is also a native
DOM event.

## Slots

The default slot is the component's children. Some components have named
slots, such as Button's `leftIcon`, and some pass data to their slot, such as
Table's `cell`, which gets `{ row, column, value }`.

:::frameworks
**React**

```tsx
<Button leftIcon={<HugeIcon icon={MailSend01Icon} />}>Send</Button>

<Table
  columns={columns}
  rows={rows}
  renderCell={({ value }) => <strong>{String(value)}</strong>}
/>
```

Named slots are props of the same name. A slot that receives data is a
function prop named `render` + the slot's name.

**Vue**

```vue
<Button>
  Send
  <template #leftIcon><HugeIcon :icon="MailSend01Icon" /></template>
</Button>

<Table :columns="columns" :rows="rows">
  <template #cell="{ value }"><strong>{{ value }}</strong></template>
</Table>
```

**Svelte**

```svelte
<Button>
  Send
  {#snippet leftIcon()}<HugeIcon icon={MailSend01Icon} />{/snippet}
</Button>

<Table {columns} {rows}>
  {#snippet cell({ value })}<strong>{value}</strong>{/snippet}
</Table>
```

**Solid**

```tsx
<Button leftIcon={<HugeIcon icon={MailSend01Icon} />}>Send</Button>

<Table
  columns={columns}
  rows={rows}
  renderCell={({ value }) => <strong>{String(value)}</strong>}
/>
```

Named slots are props of the same name. A slot that receives data is a
function prop named `render` + the slot's name.

**Qwik**

```tsx
<Button leftIcon$={() => <HugeIcon icon={MailSend01Icon} />}>Send</Button>

<Table
  columns={columns}
  rows={rows}
  cell$={({ value }) => <strong>{String(value)}</strong>}
/>
```

A named slot is a function prop named after the slot with a `$` suffix.

**Angular**

```html
<uf-button>
  Send
  <ng-template ufButtonLeftIcon><uf-huge-icon [icon]="MailSend01Icon" /></ng-template>
</uf-button>

<uf-table [columns]="columns" [rows]="rows">
  <ng-template ufTableCell let-value="value"><strong>{{ value }}</strong></ng-template>
</uf-table>
```

A named slot is an `ng-template` with the directive `uf` + the component's
name + the slot's name. Import the directive class (`ButtonLeftIcon`,
`TableCell`) from `@butterui/angular`, beside the components.

**Astro**

```astro
<Button>
  Send
  <HugeIcon slot="leftIcon" icon={MailSend01Icon} />
</Button>
```

A slot that receives data is a function prop named after the slot:

```astro
<Table
  columns={columns}
  rows={rows}
  cell={({ value }) => <strong>{String(value)}</strong>}
/>
```

:::

## Astro

The Astro components render on the server. Static components (Badge, Card,
Alert and so on) work as they are. Most interactive ones add a small inline
script after themselves, so they work in the browser too, and their events are
DOM events on the component's root element. The rest render their initial state
only and have no events. Each interactive component's page says which it is.

When you need one that only renders its initial state, or want to bind its
state to your own code, build it in another framework and render that as an
[island](https://docs.astro.build/en/concepts/islands/).
Put the whole component, parts and all, in one island: parts share state
through their parent, and children passed in from Astro arrive as static HTML.

```tsx title="src/components/ProfileDialog.tsx"
import { Button, Dialog, DialogContent, DialogOverlay, DialogTitle, DialogTrigger } from "@butterui/react";

export default function ProfileDialog() {
  return (
    <Dialog>
      <DialogTrigger><Button>Edit profile</Button></DialogTrigger>
      <DialogOverlay />
      <DialogContent>
        <DialogTitle>Edit profile</DialogTitle>
      </DialogContent>
    </Dialog>
  );
}
```

```astro
---
import ProfileDialog from "../components/ProfileDialog";
---

<ProfileDialog client:load />
```
