A sidebar lists the places of an app in a column of glass.

```tsx
import {
  Icon, Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger,
} from 'opaline';

<SidebarProvider>
  <Sidebar aria-label="Cutting bench" value={place} onValueChange={set_place}>
    <SidebarHeader><SidebarTrigger /></SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Bench</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton value="all"><Icon name="stone" /><span>All cuts</span></SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>
  <SidebarInset>…</SidebarInset>
</SidebarProvider>
```

Keep this order of the parts, and put the page in `SidebarInset`. In a narrow window, the sidebar opens above the page. Ctrl+B or ⌘B opens and closes it.

**Do**

- Set `collapsible="icon"` to keep a column of icons on the page. Give each row a `tooltip`.
- Put a long list in a ScrollArea, between the header and the footer.

**Do not**

- Do not use a sidebar for fewer than five places. Use a TabBar.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/sidebar)
