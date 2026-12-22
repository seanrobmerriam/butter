<script setup lang="ts">
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@butterui/vue";
</script>

<template>
  <ContextMenu>
    <ContextMenuTrigger
      focusable
      class="flex h-36 w-72 items-center justify-center rounded-md border border-dashed"
    >
      Right-click here
    </ContextMenuTrigger>
    <ContextMenuContent>
      <ContextMenuItem>
        Back
        <ContextMenuShortcut>⌘[</ContextMenuShortcut>
      </ContextMenuItem>
      <ContextMenuItem disabled>Forward</ContextMenuItem>
      <ContextMenuItem>Reload</ContextMenuItem>
      <ContextMenuSub>
        <ContextMenuSubTrigger>More tools</ContextMenuSubTrigger>
        <ContextMenuSubContent>
          <ContextMenuItem>Save page as…</ContextMenuItem>
          <ContextMenuItem>Developer tools</ContextMenuItem>
        </ContextMenuSubContent>
      </ContextMenuSub>
      <ContextMenuSeparator />
      <ContextMenuCheckboxItem>Show bookmarks bar</ContextMenuCheckboxItem>
      <ContextMenuSeparator />
      <ContextMenuLabel inset>Theme</ContextMenuLabel>
      <ContextMenuRadioGroup defaultValue="system">
        <ContextMenuRadioItem value="light">Light</ContextMenuRadioItem>
        <ContextMenuRadioItem value="dark">Dark</ContextMenuRadioItem>
        <ContextMenuRadioItem value="system">System</ContextMenuRadioItem>
      </ContextMenuRadioGroup>
      <ContextMenuSeparator />
      <ContextMenuItem destructive>Delete</ContextMenuItem>
    </ContextMenuContent>
  </ContextMenu>
</template>
