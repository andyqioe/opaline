// The sidebar of the bench: three pages, and one page for each component.

import { PARTS } from 'catalog';
import {
  Icon, type IconName, ScrollArea, SearchField, Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarTrigger,
} from 'opaline';
import { useState } from 'react';

interface Place {
  readonly id: string;
  readonly label: string;
  readonly group: string;
  readonly icon?: IconName;
}

const PLACES: readonly Place[] = [
  { id: 'lens', label: 'Lens', group: 'Bench', icon: 'lens' },
  { id: 'cuts', label: 'Cutting list', group: 'Bench', icon: 'stone' },
  { id: 'light', label: 'Light', group: 'Bench', icon: 'light' },
  ...PARTS.map(({ name, group }) => ({ id: name, label: name, group })),
];

const HEADER_PX = 108;

export interface NavigationProps {
  page_id: string;
  onPageChange: (page_id: string) => void;
}

function show_place({ id, label, icon }: Place) {
  return (
    <SidebarMenuItem key={id}>
      <SidebarMenuButton value={id}>{icon && <Icon name={icon} />}<span>{label}</span></SidebarMenuButton>
    </SidebarMenuItem>
  );
}

export function Navigation({ page_id, onPageChange }: NavigationProps) {
  const [query, set_query] = useState('');
  const places = PLACES.filter(({ label }) => label.toLowerCase().includes(query.trim().toLowerCase()));
  const groups = [...new Set(places.map(({ group }) => group))];
  return (
    <Sidebar aria-label="Pages" value={page_id} onValueChange={onPageChange}>
      <SidebarHeader>
        <div className="bench_line"><strong className="bench_name">Opaline</strong><SidebarTrigger /></div>
        <SearchField aria-label="Search the components" placeholder="Search" value={query} onValueChange={set_query} />
      </SidebarHeader>
      <ScrollArea bar={HEADER_PX}>
        <SidebarContent>
          {groups.map((group) => (
            <SidebarGroup key={group}>
              <SidebarGroupLabel>{group}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>{places.filter((place) => place.group === group).map(show_place)}</SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
          {groups.length === 0 && <p className="note bench_empty">No component has this name.</p>}
        </SidebarContent>
      </ScrollArea>
    </Sidebar>
  );
}
