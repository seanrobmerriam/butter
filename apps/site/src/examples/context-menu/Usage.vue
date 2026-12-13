<script setup lang="ts">
import { ContextMenu, ContextMenuCheckboxItem, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuTrigger } from "@/components/vue";
</script>

<template>
  <ContextMenu>
    <ContextMenuTrigger class="flex h-36 w-72 items-center justify-center rounded-md border border-dashed">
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
      <ContextMenuLabel inset>People</ContextMenuLabel>
      <ContextMenuRadioGroup defaultValue="pedro">
        <ContextMenuRadioItem value="pedro">Pedro Duarte</ContextMenuRadioItem>
        <ContextMenuRadioItem value="colm">Colm Tuite</ContextMenuRadioItem>
      </ContextMenuRadioGroup>
      <ContextMenuSeparator />
      <ContextMenuItem destructive>Delete</ContextMenuItem>
    </ContextMenuContent>
  </ContextMenu>
</template>
