<script setup lang="ts">
import { Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandInput, CommandItem, CommandList, Kbd } from "@butterui/vue";
</script>

<template>
  <CommandDialog>
    <CommandDialogTrigger>
      Search…
      <Kbd>⌘K</Kbd>
    </CommandDialogTrigger>
    <CommandDialogOverlay />
    <CommandDialogContent>
      <Command>
        <CommandInput />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandItem value="docs">Documentation</CommandItem>
          <CommandItem value="changelog">Changelog</CommandItem>
        </CommandList>
      </Command>
    </CommandDialogContent>
  </CommandDialog>
</template>
