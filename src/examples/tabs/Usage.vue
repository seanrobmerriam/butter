<script setup lang="ts">
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/vue";
</script>

<template>
  <Tabs defaultValue="account">
    <TabsList>
      <TabsTrigger value="account">Account</TabsTrigger>
      <TabsTrigger value="password">Password</TabsTrigger>
      <TabsTrigger value="billing" disabled>Billing</TabsTrigger>
    </TabsList>
    <TabsContent value="account">Change your account details here.</TabsContent>
    <TabsContent value="password">Change your password here.</TabsContent>
    <TabsContent value="billing">Billing is coming soon.</TabsContent>
  </Tabs>
</template>
