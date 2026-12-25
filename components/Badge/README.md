A badge shows a status in one or two words.

```tsx
import { Badge } from 'opaline';

<Badge state="good">Set</Badge>
<Badge state="warn">In work</Badge>
<Badge state="bad">Cracked</Badge>
```

Each state has its own icon. The icon and the words give the meaning, and the color only helps.

**Do**

- Put the badge at the end of a row, or after a title.
- Use the same word for the same status in all views.

**Do not**

- Do not use a badge as a button.
- Do not put a badge directly on the stone. Put it on a `regular` pane.

Opaline adds this component. Glisse does not have it.
