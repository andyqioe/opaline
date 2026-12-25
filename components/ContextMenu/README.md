A context menu shows the actions for one area of the page.

```tsx
import { ContextMenu, Glass } from 'opaline';

<ContextMenu aria-label="Actions for the cut" items={actions}>
  <Glass variant="regular">…</Glass>
</ContextMenu>
```

A person opens it with the right button of the mouse, or holds a finger on the area. The menu key of a keyboard also opens it. Its `items` are the same as the items of a Menu.

**Do**

- Show the same actions in a visible control. A person cannot see that an area has a context menu.
- Use a maximum of seven actions.

**Do not**

- Do not use a context menu on text that a person wants to select and copy.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/context-menu)
