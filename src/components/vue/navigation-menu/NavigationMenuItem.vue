<script lang="ts">
import type { InjectionKey } from "vue";

export const NavigationMenuItemIdKey: InjectionKey<string> = Symbol(
  "astroaccess.navigation-menu.item-id",
);
</script>

<script setup lang="ts">
import { provide, useId } from "vue";

defineSlots<{ default?(): unknown }>();

const id = `uf-id-${useId()}`;

provide(NavigationMenuItemIdKey, id);
</script>

<template>
  <div class="relative" data-navigation-menu-item="true" :data-item-id="id">
    <slot />
  </div>
</template>
