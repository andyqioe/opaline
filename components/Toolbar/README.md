A toolbar holds the title and the tools of a view in one row.

```tsx
import { Icon, SearchField, Toolbar, ToolbarTitle } from 'opaline';

<Toolbar
  aria-label="Cutting list"
  items={[
    <ToolbarTitle title="Cutting list" subtitle="3 cuts" />,
    'spacer',
    [{ label: 'Add a cut', icon: <Icon name="plus" />, onSelect: add_cut }],
    <SearchField aria-label="Search the cuts" />,
  ]}
/>
```

`items` has three types of entry. A list of tools becomes one group of glass. The word `'spacer'` moves the next entries to the end. All other elements stay as they are.

**Do**

- Put related tools in one group.
- Set `pressed` on a tool that is on.
- Put a toolbar that has a title on a pane of glass.

**Do not**

- Do not let content move below a toolbar without a ScrollArea.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/toolbar)
