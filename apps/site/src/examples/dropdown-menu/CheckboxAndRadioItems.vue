<script setup lang="ts">
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuTrigger, HugeIcon } from "@butterui/vue";
import { MoreHorizontalIcon } from "@hugeicons/core-free-icons";
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger variant="ghost" iconOnly aria-label="View options">
      <HugeIcon :icon="MoreHorizontalIcon" size="sm" />
    </DropdownMenuTrigger>
    <DropdownMenuContent align="start">
      <DropdownMenuLabel inset>Show</DropdownMenuLabel>
      <DropdownMenuCheckboxItem defaultChecked>Status bar</DropdownMenuCheckboxItem>
      <DropdownMenuCheckboxItem>Activity panel</DropdownMenuCheckboxItem>
      <DropdownMenuSeparator />
      <DropdownMenuRadioGroup defaultValue="comfortable" label="Density">
        <DropdownMenuRadioItem value="compact">Compact</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="comfortable">Comfortable</DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
