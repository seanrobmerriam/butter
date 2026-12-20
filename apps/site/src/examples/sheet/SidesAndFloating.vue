<script setup lang="ts">
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@butterui/vue";
</script>

<template>
  <div class="flex flex-wrap gap-3">
    <Sheet>
      <SheetTrigger size="sm">Left</SheetTrigger>
      <SheetOverlay />
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
          <SheetDescription>Slides in from the left.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
    <Sheet>
      <SheetTrigger size="sm">Bottom</SheetTrigger>
      <SheetOverlay />
      <SheetContent side="bottom">
        <SheetHeader>
          <SheetTitle>Share</SheetTitle>
          <SheetDescription>Slides up from the bottom.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
    <Sheet>
      <SheetTrigger size="sm">Floating</SheetTrigger>
      <SheetOverlay />
      <SheetContent side="right" floating>
        <SheetHeader>
          <SheetTitle>Notifications</SheetTitle>
          <SheetDescription>Keeps a gap from the edges.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  </div>
</template>
