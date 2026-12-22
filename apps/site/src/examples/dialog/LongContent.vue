<script setup lang="ts">
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogTitle, DialogTrigger } from "@butterui/vue";
</script>

<template>
  <Dialog>
    <DialogTrigger variant="ghost">Read the terms</DialogTrigger>
    <DialogOverlay />
    <DialogContent :showClose="false">
      <DialogHeader>
        <DialogTitle>Terms of service</DialogTitle>
        <DialogDescription>Please read these before you continue.</DialogDescription>
      </DialogHeader>
      <div class="space-y-3 text-sm">
        <p>
          These terms cover your use of the service, including any content you upload, share or create while using it. By creating an account you agree to them.
        </p>
        <p>
          You keep the rights to your content. You give us permission to store, copy and show it only as needed to run the service for you.
        </p>
        <p>
          We may change these terms. When we do, we will tell you before the change takes effect, and you can close your account if you don't agree.
        </p>
        <p>
          The service is provided as is. We work to keep it available and secure, but we can't promise it will always be free of errors or interruptions.
        </p>
        <p>
          Either of us can end this agreement at any time. When you close your account, we delete your content within 30 days, apart from what the law requires us to keep.
        </p>
      </div>
      <DialogFooter>
        <DialogClose><Button variant="outline">Decline</Button></DialogClose>
        <DialogClose><Button>Accept</Button></DialogClose>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
