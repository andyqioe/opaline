A list shows rows of one type on a pane.

```tsx
import { Badge, Checkbox, Glass, List } from 'opaline';

<Glass variant="regular">
  <List
    items={[{
      id: 'ridge',
      title: 'Blue ridge 7',
      note: '4.20 ct, Queensland',
      start: <Checkbox aria-label="Blue ridge 7" />,
      end: <Badge state="good">Set</Badge>,
    }]}
  />
</Glass>
```

`start` and `end` are optional. The text takes all of the free width.

**Do**

- Put the list on a `regular` pane.
- Keep the same type of element at the end of each row.

**Do not**

- Do not make a pane of glass for each row. The lines are sufficient.

Opaline adds this component. Glisse does not have it.
