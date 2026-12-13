<script setup lang="ts">
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/vue";
</script>

<template>
  <Accordion type="single">
    <AccordionItem value="shipping">
      <AccordionTrigger>What are the shipping options?</AccordionTrigger>
      <AccordionContent>
        Standard shipping takes 3–5 business days. Express arrives the next day.
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="returns">
      <AccordionTrigger>Can I return an item?</AccordionTrigger>
      <AccordionContent>Yes. Unused items can be returned within 30 days.</AccordionContent>
    </AccordionItem>
  </Accordion>
</template>
