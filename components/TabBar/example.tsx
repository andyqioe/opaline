// @dsCard group="Navigation" height=168
import { Icon, TabBar } from 'opaline';

const ITEMS = [
  { value: 'lens', label: 'Lens', icon: <Icon name="lens" /> },
  { value: 'cuts', label: 'Cuts', icon: <Icon name="stone" /> },
  { value: 'light', label: 'Light', icon: <Icon name="light" /> },
  { value: 'search', label: 'Search', icon: <Icon name="search" /> },
];

export function Example() {
  return <TabBar aria-label="Sections" items={ITEMS} defaultValue="cuts" />;
}
