<script setup lang="ts">
import { Button, Command, CommandDialog, CommandDialogContent, CommandDialogOverlay, CommandDialogTrigger, CommandEmpty, CommandInput, CommandItem, CommandList, Kbd } from "@/components/vue";
</script>

<template>
  <CommandDialog>
    <CommandDialogTrigger>
      <Button variant="outline">
        Search…
        <Kbd>⌘K</Kbd>
      </Button>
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
