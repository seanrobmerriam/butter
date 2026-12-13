<script setup lang="ts">
import { HugeIcon, Menubar, MenubarContent, MenubarGroup, MenubarMegaItem, MenubarMenu, MenubarTrigger } from "@/components/vue";
import { ZapIcon } from "@/components/vue/icon/icons";
</script>

<template>
  <Menubar>
    <MenubarMenu>
      <MenubarTrigger>Products</MenubarTrigger>
      <MenubarContent variant="mega">
        <MenubarGroup>
          <MenubarMegaItem
            title="Analytics"
            description="Understand your traffic"
            href="/analytics"
          >
            <template #leftIcon>
              <HugeIcon :icon="ZapIcon" />
            </template>
          </MenubarMegaItem>
          <MenubarMegaItem
            title="Automations"
            description="Workflows without code"
            href="/automations"
          />
        </MenubarGroup>
      </MenubarContent>
    </MenubarMenu>
  </Menubar>
</template>
