---
title: File Upload
description: "Picks files by browsing or by dragging them onto a dropzone, with validation and a preview list."
---

## Usage

Clicking the dropzone opens the picker, and so do Enter and Space when it has focus. With `multiple`, each pick or drop adds to the list. Files that don't match `accept` or exceed `maxSize` (bytes) are left out, listed under the dropzone, and reported through the `reject` event. Name the `FileUploadInput` to submit the files with a form.

::example{name="file-upload/usage"}

## Custom dropzone

Pass your own content to the dropzone. It acts as a button, so keep links and buttons out of it.

::example{name="file-upload/custom-dropzone"}

## Button only

Leave out the dropzone and open the picker with a `FileUploadTrigger`. It takes Button's `variant` and `size` (default: `outline`).

::example{name="file-upload/button-only"}

Picks files (the `files` model) from its FileUploadInput, opened by a FileUploadTrigger or a click on the FileUploadDropzone, or dropped on the dropzone. With `multiple`, new files are added to the list; otherwise a new file replaces the old one. Files that don't match `accept` or exceed `maxSize` are left out, listed as errors, and reported with `reject`.

A drop target that also opens the picker on click, Enter or Space; files dropped on it reach the FileUpload. It acts as a button, so put a FileUploadTrigger beside it rather than inside.

## Import

:::frameworks

**React**

```ts
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/react";
```

**Vue**

```ts
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/vue";
```

**Svelte**

```ts
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/svelte";
```

**Solid**

```ts
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/solid";
```

**Qwik**

```ts
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/qwik";
```

**Angular**

```ts
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/angular";
```

**Astro**

```ts
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/astro";
```

:::

## Usage code

:::frameworks

**React**

```tsx
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview } from "@butterui/react";

export function Example() {
  return (
    <FileUpload multiple accept="image/*" maxSize={5242880}>
      <FileUploadDropzone />
      <FileUploadInput name="photos" />
      <FileUploadPreview />
    </FileUpload>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview } from "@butterui/vue";
</script>

<template>
  <FileUpload multiple accept="image/*" :maxSize="5242880">
    <FileUploadDropzone />
    <FileUploadInput name="photos" />
    <FileUploadPreview />
  </FileUpload>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview } from "@butterui/svelte";
</script>

<FileUpload multiple accept="image/*" maxSize={5242880}>
  <FileUploadDropzone />
  <FileUploadInput name="photos" />
  <FileUploadPreview />
</FileUpload>
```

**Solid**

```tsx
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview } from "@butterui/solid";

export function Example() {
  return (
    <FileUpload multiple accept="image/*" maxSize={5242880}>
      <FileUploadDropzone />
      <FileUploadInput name="photos" />
      <FileUploadPreview />
    </FileUpload>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <FileUpload multiple accept="image/*" maxSize={5242880}>
      <FileUploadDropzone />
      <FileUploadInput name="photos" />
      <FileUploadPreview />
    </FileUpload>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview],
  template: `
    <uf-file-upload [multiple]="true" accept="image/*" [maxSize]="5242880">
      <uf-file-upload-dropzone />
      <uf-file-upload-input name="photos" />
      <uf-file-upload-preview />
    </uf-file-upload>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview } from "@butterui/astro";
---

<FileUpload multiple accept="image/*" maxSize={5242880}>
  <FileUploadDropzone />
  <FileUploadInput name="photos" />
  <FileUploadPreview />
</FileUpload>
```

:::

## Custom dropzone code

:::frameworks

**React**

```tsx
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview } from "@butterui/react";

export function Example() {
  return (
    <FileUpload accept=".pdf">
      <FileUploadDropzone>
        <p className="text-sm font-medium">Drop your CV here</p>
        <p className="text-xs text-muted-foreground">PDF only</p>
      </FileUploadDropzone>
      <FileUploadInput name="cv" />
      <FileUploadPreview />
    </FileUpload>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview } from "@butterui/vue";
</script>

<template>
  <FileUpload accept=".pdf">
    <FileUploadDropzone>
      <p class="text-sm font-medium">Drop your CV here</p>
      <p class="text-xs text-muted-foreground">PDF only</p>
    </FileUploadDropzone>
    <FileUploadInput name="cv" />
    <FileUploadPreview />
  </FileUpload>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview } from "@butterui/svelte";
</script>

<FileUpload accept=".pdf">
  <FileUploadDropzone>
    <p class="text-sm font-medium">Drop your CV here</p>
    <p class="text-xs text-muted-foreground">PDF only</p>
  </FileUploadDropzone>
  <FileUploadInput name="cv" />
  <FileUploadPreview />
</FileUpload>
```

**Solid**

```tsx
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview } from "@butterui/solid";

export function Example() {
  return (
    <FileUpload accept=".pdf">
      <FileUploadDropzone>
        <p class="text-sm font-medium">Drop your CV here</p>
        <p class="text-xs text-muted-foreground">PDF only</p>
      </FileUploadDropzone>
      <FileUploadInput name="cv" />
      <FileUploadPreview />
    </FileUpload>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <FileUpload accept=".pdf">
      <FileUploadDropzone>
        <p class="text-sm font-medium">Drop your CV here</p>
        <p class="text-xs text-muted-foreground">PDF only</p>
      </FileUploadDropzone>
      <FileUploadInput name="cv" />
      <FileUploadPreview />
    </FileUpload>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview],
  template: `
    <uf-file-upload accept=".pdf">
      <uf-file-upload-dropzone>
        <p class="text-sm font-medium">Drop your CV here</p>
        <p class="text-xs text-muted-foreground">PDF only</p>
      </uf-file-upload-dropzone>
      <uf-file-upload-input name="cv" />
      <uf-file-upload-preview />
    </uf-file-upload>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { FileUpload, FileUploadDropzone, FileUploadInput, FileUploadPreview } from "@butterui/astro";
---

<FileUpload accept=".pdf">
  <FileUploadDropzone>
    <p class="text-sm font-medium">Drop your CV here</p>
    <p class="text-xs text-muted-foreground">PDF only</p>
  </FileUploadDropzone>
  <FileUploadInput name="cv" />
  <FileUploadPreview />
</FileUpload>
```

:::

## Button only code

:::frameworks

**React**

```tsx
import { FileUpload, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/react";

export function Example() {
  return (
    <FileUpload>
      <FileUploadTrigger>Choose file</FileUploadTrigger>
      <FileUploadInput name="attachment" />
      <FileUploadPreview />
    </FileUpload>
  );
}
```

**Vue**

```vue
<script setup lang="ts">
import { FileUpload, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/vue";
</script>

<template>
  <FileUpload>
    <FileUploadTrigger>Choose file</FileUploadTrigger>
    <FileUploadInput name="attachment" />
    <FileUploadPreview />
  </FileUpload>
</template>
```

**Svelte**

```svelte
<script lang="ts">
  import { FileUpload, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/svelte";
</script>

<FileUpload>
  <FileUploadTrigger>Choose file</FileUploadTrigger>
  <FileUploadInput name="attachment" />
  <FileUploadPreview />
</FileUpload>
```

**Solid**

```tsx
import { FileUpload, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/solid";

export function Example() {
  return (
    <FileUpload>
      <FileUploadTrigger>Choose file</FileUploadTrigger>
      <FileUploadInput name="attachment" />
      <FileUploadPreview />
    </FileUpload>
  );
}
```

**Qwik**

```tsx
import { component$ } from "@qwik.dev/core";
import { FileUpload, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/qwik";

export const Example = component$(() => {
  return (
    <FileUpload>
      <FileUploadTrigger>Choose file</FileUploadTrigger>
      <FileUploadInput name="attachment" />
      <FileUploadPreview />
    </FileUpload>
  );
});
```

**Angular**

```ts
import { Component } from "@angular/core";
import { FileUpload, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/angular";

@Component({
  selector: "app-example",
  imports: [FileUpload, FileUploadInput, FileUploadPreview, FileUploadTrigger],
  template: `
    <uf-file-upload>
      <uf-file-upload-trigger>Choose file</uf-file-upload-trigger>
      <uf-file-upload-input name="attachment" />
      <uf-file-upload-preview />
    </uf-file-upload>
  `,
})
export class Example {}
```

**Astro**

```astro
---
import { FileUpload, FileUploadInput, FileUploadPreview, FileUploadTrigger } from "@butterui/astro";
---

<FileUpload>
  <FileUploadTrigger>Choose file</FileUploadTrigger>
  <FileUploadInput name="attachment" />
  <FileUploadPreview />
</FileUpload>
```

:::

:::note
The Astro version adds a small inline script after itself, so it works in the browser with no framework island. Its events are DOM events on the component's root element, such as `addEventListener("reject", …)`.
:::

## Styling

Each part has a `data-slot`, and this component also sets `data-disabled`, `data-drag-over`, `data-variant` and `data-size`. The API reference below lists them part by part. Select them in your stylesheet, or with Tailwind's `data-*` variants in `class`. See [Style with data attributes](/docs/styling/#style-with-data-attributes).

```css
[data-slot="file-upload"][data-disabled] {
  /* your styles */
}
```

## API reference

### FileUpload

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `multiple` | `boolean` | `false` | Allows several files. Each new pick or drop adds to the list. |
| `accept` | `string` | `""` | Accepted types: extensions (`.png`), wildcards (`image/*`) or exact types, comma-separated. |
| `maxSize` | `number` | `0` | Maximum file size in bytes. |
| `disabled` | `boolean` | `false` | Prevents interaction and dims the control. |

#### Models

Two-way bound values. Leave one unbound and the component keeps its own state. See [binding models](/docs/framework-conventions/#models).

| Model | Type | React / Solid callback | Description |
| --- | --- | --- | --- |
| `files` | `File[]` | `onFilesChange` | The accepted files. |

#### Events

| Event | React / Solid prop | Payload | Description |
| --- | --- | --- | --- |
| `reject` | `onReject` | `string[]` | Fires with a message for each file that failed `accept` or `maxSize`. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"file-upload"` | Names the part, on its root element. |
| `data-disabled` | present or absent | Present when the part is disabled. |

Angular selector: `<uf-file-upload>`

### FileUploadDropzone

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"file-upload-dropzone"` | Names the part, on its root element. |
| `data-drag-over` | present or absent | Present while files are dragged over the dropzone. |

Angular selector: `<uf-file-upload-dropzone>`

### FileUploadInput

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | The form field name the value is submitted under. |

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"file-upload-input"` | Names the part, on its root element. |

Angular selector: `<uf-file-upload-input>`

### FileUploadPreview

Takes no children.

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"file-upload-preview"` | Names the part, on its root element. |

Angular selector: `<uf-file-upload-preview>`

### FileUploadTrigger

#### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"outline"` | Button's variants (default: outline). |
| `size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | `"default"` | Button's sizes: xs, sm, default, lg or xl. |

#### Data attributes

| Attribute | Values | Description |
| --- | --- | --- |
| `data-slot` | `"file-upload-trigger"` | Names the part, on its root element. |
| `data-variant` | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "destructive-solid" \| "success-solid" \| "warning-solid" \| "info-solid" \| "outline" \| "secondary" \| "ghost" \| "link"` | The `variant` prop. |
| `data-size` | `"default" \| "xs" \| "sm" \| "lg" \| "xl"` | The `size` prop. |

Angular selector: `<uf-file-upload-trigger>`
