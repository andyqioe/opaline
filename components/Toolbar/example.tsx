// @dsCard group="Navigation" height=168
import { Glass, Icon, SearchField, Toolbar, type ToolbarEntry, ToolbarTitle } from 'opaline';
import { useState } from 'react';
import './example.css';

export function Example() {
  const [is_lit, set_lit] = useState(true);
  const items: ToolbarEntry[] = [
    <ToolbarTitle title="Cutting list" subtitle="3 cuts" />,
    'spacer',
    [
      { label: 'View options', icon: <Icon name="sliders" /> },
      { label: 'Show the light', icon: <Icon name="light" />, pressed: is_lit, onSelect: () => set_lit(!is_lit) },
    ],
    [{ label: 'Add a cut', icon: <Icon name="plus" /> }],
    <SearchField aria-label="Search the cuts" className="toolbar_search" />,
  ];
  return (
    <Glass variant="regular" className="example_window toolbar_window">
      <Toolbar aria-label="Cutting list" items={items} />
    </Glass>
  );
}
