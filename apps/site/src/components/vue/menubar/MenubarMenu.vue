<script lang="ts">
import type { InjectionKey } from "vue";

export const MenubarMenuIdKey: InjectionKey<string> = Symbol("astroaccess.menubar.menu-id");
</script>

<script setup lang="ts">
import { provide, useId } from "vue";

defineSlots<{ default?(): unknown }>();

const id = `uf-id-${useId()}`;

provide(MenubarMenuIdKey, id);
</script>

<template>
  <div class="relative" data-menubar-menu="true" :data-menu-id="id">
    <slot />
  </div>
</template>
