<script setup lang="ts">
import { Button, Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetOverlay, SheetTitle, SheetTrigger } from "@/components/vue";
</script>

<template>
  <Sheet>
    <SheetTrigger><Button variant="outline">Open cart</Button></SheetTrigger>
    <SheetOverlay />
    <SheetContent side="right">
      <SheetHeader>
        <SheetTitle>Your cart</SheetTitle>
        <SheetDescription>2 items</SheetDescription>
      </SheetHeader>
      <SheetFooter>
        <SheetClose><Button variant="outline">Keep shopping</Button></SheetClose>
        <Button>Check out</Button>
      </SheetFooter>
    </SheetContent>
  </Sheet>
</template>
