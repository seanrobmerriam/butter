<script setup lang="ts">
// The live panel beside the landing page hero: a small settings screen built only from Butter UI
// components, hydrated with Vue so every control works.
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  Badge,
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Label,
  Progress,
  Separator,
  Slider,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/vue";
import { ref } from "vue";

const previews = ref(true);
</script>

<template>
  <Card class="w-full max-w-md shadow-xl shadow-black/5">
    <CardHeader>
      <CardTitle>Project settings</CardTitle>
      <CardDescription>Every control here is a Butter UI component.</CardDescription>
      <CardAction><Badge variant="secondary">Live</Badge></CardAction>
    </CardHeader>
    <CardContent>
      <Tabs defaultValue="general">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
        </TabsList>

        <TabsContent value="general" class="mt-4 space-y-5">
          <div class="flex items-center justify-between gap-4">
            <Label for="landing-previews">Deploy previews</Label>
            <Switch id="landing-previews" name="previews" v-model:checked="previews" />
          </div>
          <div class="flex items-center justify-between gap-4">
            <Label for="landing-notify">Email notifications</Label>
            <Switch id="landing-notify" name="notify" />
          </div>
          <Separator />
          <div class="space-y-3">
            <div class="flex items-center justify-between text-sm">
              <span class="font-medium">Build concurrency</span>
              <span class="text-muted-foreground">Up to 8 jobs</span>
            </div>
            <Slider :defaultValue="[60]" :max="100" :step="1" aria-label="Build concurrency" />
          </div>
        </TabsContent>

        <TabsContent value="team" class="mt-4 space-y-4">
          <div class="flex items-center justify-between gap-4">
            <AvatarGroup :max="3">
              <Avatar><AvatarFallback>AL</AvatarFallback></Avatar>
              <Avatar><AvatarFallback>GH</AvatarFallback></Avatar>
              <Avatar><AvatarFallback>KJ</AvatarFallback></Avatar>
              <Avatar><AvatarFallback>MH</AvatarFallback></Avatar>
            </AvatarGroup>
            <Button variant="outline" size="sm">Invite</Button>
          </div>
          <div class="space-y-2">
            <div class="flex items-center justify-between text-sm">
              <span class="font-medium">Seats used</span>
              <span class="text-muted-foreground">4 of 5</span>
            </div>
            <Progress :value="80" aria-label="Seats used" />
          </div>
        </TabsContent>
      </Tabs>
    </CardContent>
    <CardFooter class="justify-end gap-2">
      <Button variant="ghost">Cancel</Button>
      <Button>Save changes</Button>
    </CardFooter>
  </Card>
</template>
