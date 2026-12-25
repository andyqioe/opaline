An icon is a line drawing that makes a control quicker to find.

```tsx
import { Button, Icon } from 'opaline';

<Button icon={<Icon name="copy" />}>Copy the values</Button>
<Button icon={<Icon name="copy" />} aria-label="Copy the values" />
```

Opaline has these icons: `check`, `close`, `alert`, `plus`, `minus`, `remove`, `copy`, `search`, `sliders`, `light`, `lens`, `stone`, `chevron_down`, `chevron_left` and `chevron_right`. They have a 20 px grid, a line of 1.75 px and sharp corners.

**Do**

- Give a control that has only an icon an `aria-label`. A screen reader ignores the icon.
- Draw a new icon on the same grid, with the same line and with `currentColor`.

**Do not**

- Do not set the size or the color of an icon. The control sets the size, and the text sets the color.

Opaline adds this component. Glisse does not have it.
