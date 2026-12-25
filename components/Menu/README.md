A menu is a button that opens a short list of actions.

```tsx
import { Icon, Menu } from 'opaline';

<Menu
  aria-label="Actions for the cut"
  items={[
    { label: 'Copy the values', icon: <Icon name="copy" />, onSelect: copy_values },
    'separator',
    { label: 'Remove the cut', icon: <Icon name="remove" />, destructive: true, onSelect: ask_remove },
  ]}
/>
```

The menu grows out of its button and agrees with the right side of the button. `align="start"` uses the left side.

**Do**

- Give the menu an `aria-label`. It names the button and the list.
- Put `'separator'` between two groups of actions.
- Put the action that removes something at the end.

**Do not**

- Do not put a menu in an element with `overflow: hidden`. That element cuts the list.
- Do not use a menu for a value in a form. Use a Select.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/menu)
