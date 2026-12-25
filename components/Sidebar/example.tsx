// @dsCard group="Navigation" height=420
import {
  Icon, type IconName, Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInset,
  SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger,
} from 'opaline';
import './example.css';

interface Row {
  readonly value: string;
  readonly label: string;
  readonly icon: IconName;
  readonly count?: number;
}

const GROUPS: readonly { readonly label: string; readonly rows: readonly Row[] }[] = [
  { label: 'Bench', rows: [
    { value: 'all', label: 'All cuts', icon: 'stone', count: 12 },
    { value: 'set', label: 'Set', icon: 'check', count: 9 },
    { value: 'work', label: 'In work', icon: 'light', count: 3 },
  ] },
  { label: 'Tools', rows: [
    { value: 'lens', label: 'Lens', icon: 'lens' },
    { value: 'values', label: 'Values', icon: 'sliders' },
  ] },
];

function _show_row({ value, label, icon, count }: Row) {
  return (
    <SidebarMenuItem key={value}>
      <SidebarMenuButton value={value}><Icon name={icon} /><span>{label}</span></SidebarMenuButton>
      {count && <SidebarMenuBadge>{count}</SidebarMenuBadge>}
    </SidebarMenuItem>
  );
}

export function Example() {
  return (
    <SidebarProvider className="sidebar_box" shortcut={false} breakpoint={0}>
      <Sidebar aria-label="Cutting bench" defaultValue="all">
        <SidebarHeader><SidebarTrigger /></SidebarHeader>
        <SidebarContent>
          {GROUPS.map(({ label, rows }) => (
            <SidebarGroup key={label}>
              <SidebarGroupLabel>{label}</SidebarGroupLabel>
              <SidebarGroupContent><SidebarMenu>{rows.map(_show_row)}</SidebarMenu></SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
      </Sidebar>
      <SidebarInset />
    </SidebarProvider>
  );
}
