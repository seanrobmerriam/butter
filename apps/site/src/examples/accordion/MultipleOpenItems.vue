<script setup lang="ts">
import { Accordion, AccordionContent, AccordionDescription, AccordionItem, AccordionLabel, AccordionTrigger } from "@/components/vue";
</script>

<template>
  <Accordion type="multiple" :defaultValue="['a']">
    <AccordionItem value="a">
      <AccordionTrigger>
        <AccordionLabel>Account</AccordionLabel>
        <AccordionDescription>Profile and security</AccordionDescription>
      </AccordionTrigger>
      <AccordionContent>Change your name, email and password.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="b">
      <AccordionTrigger>
        <AccordionLabel>Billing</AccordionLabel>
        <AccordionDescription>Plans and invoices</AccordionDescription>
      </AccordionTrigger>
      <AccordionContent>Upgrade your plan or download past invoices.</AccordionContent>
    </AccordionItem>
  </Accordion>
</template>
