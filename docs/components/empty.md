---
title: Empty
description: "A placeholder for when there's nothing to show yet, with a hint about what to do next."
---

## Usage

Put `EmptyMedia`, `EmptyTitle` and `EmptyDescription` in an `EmptyHeader`, then any actions in `EmptyContent`. Give `EmptyTitle` a `level` to make it a heading for screen readers.

::example{name="empty/usage"}

## Outline

`outline` draws a dashed border around the area, as for an empty list or a place to drop files.

::example{name="empty/outline"}

## Sizes

`size` scales the padding, the icon and the text together: `xs`, `sm`, `default`, `lg` or `xl`.

::example{name="empty/sizes"}

## With an image

The `default` media variant shows its content as it is, such as an illustration.

::example{name="empty/with-an-image"}

## Import

:::frameworks

**React**

```ts
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/react";
```

**Vue**

```ts
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/vue";
```

**Svelte**

```ts
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/svelte";
```

**Solid**

```ts
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/solid";
```

**Qwik**

```ts
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/qwik";
```

**Angular**

```ts
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/angular";
```

**Astro**

```ts
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/react";
import { InboxIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon"><HugeIcon icon={InboxIcon} /></EmptyMedia>
        <EmptyTitle level={3}>No messages</EmptyTitle>
        <EmptyDescription>When someone writes to you, it shows up here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button>Compose</Button></EmptyContent>
    </Empty>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/vue";
import { InboxIcon } from "@hugeicons/core-free-icons";
</script>

<template>
  <Empty>
    <EmptyHeader>
      <EmptyMedia variant="icon"><HugeIcon :icon="InboxIcon" /></EmptyMedia>
      <EmptyTitle :level="3">No messages</EmptyTitle>
      <EmptyDescription>When someone writes to you, it shows up here.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent><Button>Compose</Button></EmptyContent>
  </Empty>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/svelte";
  import { InboxIcon } from "@hugeicons/core-free-icons";
</script>

<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon"><HugeIcon icon={InboxIcon} /></EmptyMedia>
    <EmptyTitle level={3}>No messages</EmptyTitle>
    <EmptyDescription>When someone writes to you, it shows up here.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent><Button>Compose</Button></EmptyContent>
</Empty>
```

**Solid**

```tsx
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/solid";
import { InboxIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon"><HugeIcon icon={InboxIcon} /></EmptyMedia>
        <EmptyTitle level={3}>No messages</EmptyTitle>
        <EmptyDescription>When someone writes to you, it shows up here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button>Compose</Button></EmptyContent>
    </Empty>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/qwik";
import { InboxIcon } from "@hugeicons/core-free-icons";

export const Example = component$(() => {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon"><HugeIcon icon={InboxIcon} /></EmptyMedia>
        <EmptyTitle level={3}>No messages</EmptyTitle>
        <EmptyDescription>When someone writes to you, it shows up here.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button>Compose</Button></EmptyContent>
    </Empty>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/angular";
import { InboxIcon } from "@hugeicons/core-free-icons";

@Component({
  selector: "app-example",
  imports: [Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon],
  template: `
    <uf-empty>
      <uf-empty-header>
        <uf-empty-media variant="icon"><uf-huge-icon [icon]="InboxIcon" /></uf-empty-media>
        <uf-empty-title [level]="3">No messages</uf-empty-title>
        <uf-empty-description>When someone writes to you, it shows up here.</uf-empty-description>
      </uf-empty-header>
      <uf-empty-content><uf-button>Compose</uf-button></uf-empty-content>
    </uf-empty>
  `,
})
export class Example {
  protected readonly InboxIcon = InboxIcon;
}
```

**Astro**

```astro
---
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/astro";
import { InboxIcon } from "@hugeicons/core-free-icons";
---

<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon"><HugeIcon icon={InboxIcon} /></EmptyMedia>
    <EmptyTitle level={3}>No messages</EmptyTitle>
    <EmptyDescription>When someone writes to you, it shows up here.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent><Button>Compose</Button></EmptyContent>
</Empty>
```

:::

## Outline code

:::frameworks

**React**

```tsx
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/react";
import { FolderAddIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <Empty outline className="max-w-md">
      <EmptyHeader>
        <EmptyMedia variant="icon"><HugeIcon icon={FolderAddIcon} /></EmptyMedia>
        <EmptyTitle>No projects yet</EmptyTitle>
        <EmptyDescription>Create a project to start organising your work.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">New project</Button>
        <Button size="sm" variant="outline">Import</Button>
      </EmptyContent>
    </Empty>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/vue";
import { FolderAddIcon } from "@hugeicons/core-free-icons";
</script>

<template>
  <Empty outline class="max-w-md">
    <EmptyHeader>
      <EmptyMedia variant="icon"><HugeIcon :icon="FolderAddIcon" /></EmptyMedia>
      <EmptyTitle>No projects yet</EmptyTitle>
      <EmptyDescription>Create a project to start organising your work.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent>
      <Button size="sm">New project</Button>
      <Button size="sm" variant="outline">Import</Button>
    </EmptyContent>
  </Empty>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/svelte";
  import { FolderAddIcon } from "@hugeicons/core-free-icons";
</script>

<Empty outline class="max-w-md">
  <EmptyHeader>
    <EmptyMedia variant="icon"><HugeIcon icon={FolderAddIcon} /></EmptyMedia>
    <EmptyTitle>No projects yet</EmptyTitle>
    <EmptyDescription>Create a project to start organising your work.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <Button size="sm">New project</Button>
    <Button size="sm" variant="outline">Import</Button>
  </EmptyContent>
</Empty>
```

**Solid**

```tsx
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/solid";
import { FolderAddIcon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <Empty outline class="max-w-md">
      <EmptyHeader>
        <EmptyMedia variant="icon"><HugeIcon icon={FolderAddIcon} /></EmptyMedia>
        <EmptyTitle>No projects yet</EmptyTitle>
        <EmptyDescription>Create a project to start organising your work.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">New project</Button>
        <Button size="sm" variant="outline">Import</Button>
      </EmptyContent>
    </Empty>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/qwik";
import { FolderAddIcon } from "@hugeicons/core-free-icons";

export const Example = component$(() => {
  return (
    <Empty outline class="max-w-md">
      <EmptyHeader>
        <EmptyMedia variant="icon"><HugeIcon icon={FolderAddIcon} /></EmptyMedia>
        <EmptyTitle>No projects yet</EmptyTitle>
        <EmptyDescription>Create a project to start organising your work.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">New project</Button>
        <Button size="sm" variant="outline">Import</Button>
      </EmptyContent>
    </Empty>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/angular";
import { FolderAddIcon } from "@hugeicons/core-free-icons";

@Component({
  selector: "app-example",
  imports: [Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon],
  template: `
    <uf-empty [outline]="true" class="max-w-md">
      <uf-empty-header>
        <uf-empty-media variant="icon"><uf-huge-icon [icon]="FolderAddIcon" /></uf-empty-media>
        <uf-empty-title>No projects yet</uf-empty-title>
        <uf-empty-description>
          Create a project to start organising your work.
        </uf-empty-description>
      </uf-empty-header>
      <uf-empty-content>
        <uf-button size="sm">New project</uf-button>
        <uf-button size="sm" variant="outline">Import</uf-button>
      </uf-empty-content>
    </uf-empty>
  `,
})
export class Example {
  protected readonly FolderAddIcon = FolderAddIcon;
}
```

**Astro**

```astro
---
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/astro";
import { FolderAddIcon } from "@hugeicons/core-free-icons";
---

<Empty outline class="max-w-md">
  <EmptyHeader>
    <EmptyMedia variant="icon"><HugeIcon icon={FolderAddIcon} /></EmptyMedia>
    <EmptyTitle>No projects yet</EmptyTitle>
    <EmptyDescription>Create a project to start organising your work.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent>
    <Button size="sm">New project</Button>
    <Button size="sm" variant="outline">Import</Button>
  </EmptyContent>
</Empty>
```

:::

## Sizes code

:::frameworks

**React**

```tsx
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/react";
import { Search01Icon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <div className="flex w-full flex-wrap items-start justify-center gap-4">
      <Empty size="sm" outline className="w-56">
        <EmptyHeader>
          <EmptyMedia variant="icon"><HugeIcon icon={Search01Icon} /></EmptyMedia>
          <EmptyTitle>No results</EmptyTitle>
          <EmptyDescription>Try another search.</EmptyDescription>
        </EmptyHeader>
      </Empty>
      <Empty size="lg" outline className="w-72">
        <EmptyHeader>
          <EmptyMedia variant="icon"><HugeIcon icon={Search01Icon} /></EmptyMedia>
          <EmptyTitle>No results</EmptyTitle>
          <EmptyDescription>Try another search.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/vue";
import { Search01Icon } from "@hugeicons/core-free-icons";
</script>

<template>
  <div class="flex w-full flex-wrap items-start justify-center gap-4">
    <Empty size="sm" outline class="w-56">
      <EmptyHeader>
        <EmptyMedia variant="icon"><HugeIcon :icon="Search01Icon" /></EmptyMedia>
        <EmptyTitle>No results</EmptyTitle>
        <EmptyDescription>Try another search.</EmptyDescription>
      </EmptyHeader>
    </Empty>
    <Empty size="lg" outline class="w-72">
      <EmptyHeader>
        <EmptyMedia variant="icon"><HugeIcon :icon="Search01Icon" /></EmptyMedia>
        <EmptyTitle>No results</EmptyTitle>
        <EmptyDescription>Try another search.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  </div>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/svelte";
  import { Search01Icon } from "@hugeicons/core-free-icons";
</script>

<div class="flex w-full flex-wrap items-start justify-center gap-4">
  <Empty size="sm" outline class="w-56">
    <EmptyHeader>
      <EmptyMedia variant="icon"><HugeIcon icon={Search01Icon} /></EmptyMedia>
      <EmptyTitle>No results</EmptyTitle>
      <EmptyDescription>Try another search.</EmptyDescription>
    </EmptyHeader>
  </Empty>
  <Empty size="lg" outline class="w-72">
    <EmptyHeader>
      <EmptyMedia variant="icon"><HugeIcon icon={Search01Icon} /></EmptyMedia>
      <EmptyTitle>No results</EmptyTitle>
      <EmptyDescription>Try another search.</EmptyDescription>
    </EmptyHeader>
  </Empty>
</div>
```

**Solid**

```tsx
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/solid";
import { Search01Icon } from "@hugeicons/core-free-icons";

export function Example() {
  return (
    <div class="flex w-full flex-wrap items-start justify-center gap-4">
      <Empty size="sm" outline class="w-56">
        <EmptyHeader>
          <EmptyMedia variant="icon"><HugeIcon icon={Search01Icon} /></EmptyMedia>
          <EmptyTitle>No results</EmptyTitle>
          <EmptyDescription>Try another search.</EmptyDescription>
        </EmptyHeader>
      </Empty>
      <Empty size="lg" outline class="w-72">
        <EmptyHeader>
          <EmptyMedia variant="icon"><HugeIcon icon={Search01Icon} /></EmptyMedia>
          <EmptyTitle>No results</EmptyTitle>
          <EmptyDescription>Try another search.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/qwik";
import { Search01Icon } from "@hugeicons/core-free-icons";

export const Example = component$(() => {
  return (
    <div class="flex w-full flex-wrap items-start justify-center gap-4">
      <Empty size="sm" outline class="w-56">
        <EmptyHeader>
          <EmptyMedia variant="icon"><HugeIcon icon={Search01Icon} /></EmptyMedia>
          <EmptyTitle>No results</EmptyTitle>
          <EmptyDescription>Try another search.</EmptyDescription>
        </EmptyHeader>
      </Empty>
      <Empty size="lg" outline class="w-72">
        <EmptyHeader>
          <EmptyMedia variant="icon"><HugeIcon icon={Search01Icon} /></EmptyMedia>
          <EmptyTitle>No results</EmptyTitle>
          <EmptyDescription>Try another search.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    </div>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/angular";
import { Search01Icon } from "@hugeicons/core-free-icons";

@Component({
  selector: "app-example",
  imports: [Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon],
  template: `
    <div class="flex w-full flex-wrap items-start justify-center gap-4">
      <uf-empty size="sm" [outline]="true" class="w-56">
        <uf-empty-header>
          <uf-empty-media variant="icon"><uf-huge-icon [icon]="Search01Icon" /></uf-empty-media>
          <uf-empty-title>No results</uf-empty-title>
          <uf-empty-description>Try another search.</uf-empty-description>
        </uf-empty-header>
      </uf-empty>
      <uf-empty size="lg" [outline]="true" class="w-72">
        <uf-empty-header>
          <uf-empty-media variant="icon"><uf-huge-icon [icon]="Search01Icon" /></uf-empty-media>
          <uf-empty-title>No results</uf-empty-title>
          <uf-empty-description>Try another search.</uf-empty-description>
        </uf-empty-header>
      </uf-empty>
    </div>
  `,
})
export class Example {
  protected readonly Search01Icon = Search01Icon;
}
```

**Astro**

```astro
---
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle, HugeIcon } from "@butterui/astro";
import { Search01Icon } from "@hugeicons/core-free-icons";
---

<div class="flex w-full flex-wrap items-start justify-center gap-4">
  <Empty size="sm" outline class="w-56">
    <EmptyHeader>
      <EmptyMedia variant="icon"><HugeIcon icon={Search01Icon} /></EmptyMedia>
      <EmptyTitle>No results</EmptyTitle>
      <EmptyDescription>Try another search.</EmptyDescription>
    </EmptyHeader>
  </Empty>
  <Empty size="lg" outline class="w-72">
    <EmptyHeader>
      <EmptyMedia variant="icon"><HugeIcon icon={Search01Icon} /></EmptyMedia>
      <EmptyTitle>No results</EmptyTitle>
      <EmptyDescription>Try another search.</EmptyDescription>
    </EmptyHeader>
  </Empty>
</div>
```

:::

## With an image code

:::frameworks

**React**

```tsx
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/react";

export function Example() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia>
          <img src="/examples/mountain-lake.svg" alt="" className="h-24 rounded-lg" />
        </EmptyMedia>
        <EmptyTitle>Nothing planned</EmptyTitle>
        <EmptyDescription>Your trips will show up here once you book one.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button variant="outline">Plan a trip</Button></EmptyContent>
    </Empty>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/vue";
</script>

<template>
  <Empty>
    <EmptyHeader>
      <EmptyMedia>
        <img src="/examples/mountain-lake.svg" alt="" class="h-24 rounded-lg" />
      </EmptyMedia>
      <EmptyTitle>Nothing planned</EmptyTitle>
      <EmptyDescription>Your trips will show up here once you book one.</EmptyDescription>
    </EmptyHeader>
    <EmptyContent><Button variant="outline">Plan a trip</Button></EmptyContent>
  </Empty>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/svelte";
</script>

<Empty>
  <EmptyHeader>
    <EmptyMedia>
      <img src="/examples/mountain-lake.svg" alt="" class="h-24 rounded-lg" />
    </EmptyMedia>
    <EmptyTitle>Nothing planned</EmptyTitle>
    <EmptyDescription>Your trips will show up here once you book one.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent><Button variant="outline">Plan a trip</Button></EmptyContent>
</Empty>
```

**Solid**

```tsx
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/solid";

export function Example() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia>
          <img src="/examples/mountain-lake.svg" alt="" class="h-24 rounded-lg" />
        </EmptyMedia>
        <EmptyTitle>Nothing planned</EmptyTitle>
        <EmptyDescription>Your trips will show up here once you book one.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button variant="outline">Plan a trip</Button></EmptyContent>
    </Empty>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia>
          <img src="/examples/mountain-lake.svg" alt="" class="h-24 rounded-lg" />
        </EmptyMedia>
        <EmptyTitle>Nothing planned</EmptyTitle>
        <EmptyDescription>Your trips will show up here once you book one.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent><Button variant="outline">Plan a trip</Button></EmptyContent>
    </Empty>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle],
  template: `
    <uf-empty>
      <uf-empty-header>
        <uf-empty-media>
          <img src="/examples/mountain-lake.svg" alt="" class="h-24 rounded-lg" />
        </uf-empty-media>
        <uf-empty-title>Nothing planned</uf-empty-title>
        <uf-empty-description>
          Your trips will show up here once you book one.
        </uf-empty-description>
      </uf-empty-header>
      <uf-empty-content><uf-button variant="outline">Plan a trip</uf-button></uf-empty-content>
    </uf-empty>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { Button, Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@butterui/astro";
---

<Empty>
  <EmptyHeader>
    <EmptyMedia>
      <img src="/examples/mountain-lake.svg" alt="" class="h-24 rounded-lg" />
    </EmptyMedia>
    <EmptyTitle>Nothing planned</EmptyTitle>
    <EmptyDescription>Your trips will show up here once you book one.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent><Button variant="outline">Plan a trip</Button></EmptyContent>
</Empty>
```

:::

## Parts

| Part | What it is |
| --- | --- |
| `Empty` | The centred area. Sets the size and the optional dashed outline. |
| `EmptyHeader` | Stacks the media, title and description. |
| `EmptyMedia` | An icon in a muted circle (`variant="icon"`) or any content, such as an image. |
| `EmptyTitle` | A short title. Give it a `level` to make it a heading. |
| `EmptyDescription` | Muted text saying what to do next. |
| `EmptyContent` | Buttons or links below the header. |

## Styling

Each part has a `data-slot`, and this component also sets `data-size` and `data-variant`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="empty"][data-size="sm"] {
  /* your styles */
}
```

## API reference

### Empty

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Scales the padding, the icon and the text together. |
| `outline` | `boolean` | `false` | Draws a dashed border around the area, as for an empty list or a drop zone. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"empty"` | Names the part, on its root element. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |

Angular selector: `<uf-empty>`

### EmptyContent

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"empty-content"` | Names the part, on its root element. |

Angular selector: `<uf-empty-content>`

### EmptyDescription

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"empty-description"` | Names the part, on its root element. |

Angular selector: `<uf-empty-description>`

### EmptyHeader

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"empty-header"` | Names the part, on its root element. |

Angular selector: `<uf-empty-header>`

### EmptyMedia

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "icon"` | `"default"` | `icon` sets an icon in a muted circle, sized by the Empty's size. `default` shows the content as it is, such as an image. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"empty-media"` | Names the part, on its root element. |
| `data-variant` | `"default" \| "icon"` | The `variant` prop. With `icon`, the part's `data-slot` is `empty-icon` instead. |

Angular selector: `<uf-empty-media>`

### EmptyTitle

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | — | Makes the title a heading of this level for screen readers. Without it, the title is plain text. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"empty-title"` | Names the part, on its root element. |

Angular selector: `<uf-empty-title>`
