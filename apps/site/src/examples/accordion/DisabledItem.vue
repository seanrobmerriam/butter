<script setup lang="ts">
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@butterui/vue";
</script>

<template>
  <Accordion :defaultValue="['plan']">
    <AccordionItem value="plan">
      <AccordionTrigger>Your plan</AccordionTrigger>
      <AccordionContent>You're on the Team plan, billed monthly.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="sso" disabled>
      <AccordionTrigger>Single sign-on (Enterprise only)</AccordionTrigger>
      <AccordionContent>Connect your identity provider.</AccordionContent>
    </AccordionItem>
  </Accordion>
</template>
