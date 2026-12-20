<script setup lang="ts">
import { HugeIcon, Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarSeparator, SidebarTrigger } from "@butterui/vue";
import { Home01Icon, Settings01Icon } from "@hugeicons/core-free-icons";
</script>

<template>
  <Sidebar id="app-sidebar" collapsible="icon" persist="app-sidebar" label="App">
    <SidebarHeader>Acme Inc.</SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Application</SidebarGroupLabel>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton href="/" isActive>
              <HugeIcon :icon="Home01Icon" size="sm" />
              <span>Home</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="/settings">
              <HugeIcon :icon="Settings01Icon" size="sm" />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>
    <SidebarSeparator />
    <SidebarFooter>v1.0</SidebarFooter>
  </Sidebar>
  <SidebarTrigger target="app-sidebar" />
</template>
