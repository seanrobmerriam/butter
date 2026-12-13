<script setup lang="ts">
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger, Field, FieldLabel, Input } from "@/components/vue";
</script>

<template>
  <Dialog>
    <DialogTrigger><Button variant="outline">Edit profile</Button></DialogTrigger>
    <DialogOverlay />
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Edit profile</DialogTitle>
        <DialogDescription>Make changes to your profile, then save.</DialogDescription>
      </DialogHeader>
      <Field>
        <FieldLabel for="name">Name</FieldLabel>
        <Input id="name" name="name" />
      </Field>
      <DialogFooter>
        <DialogClose><Button variant="outline">Cancel</Button></DialogClose>
        <Button>Save</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
