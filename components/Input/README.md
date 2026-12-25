An input takes one line of text.

```tsx
import { Icon, Input } from 'opaline';

<Input
  aria-label="Weight"
  inputMode="decimal"
  icon={<Icon name="stone" />}
  trailing="ct"
  clearable
  value={weight}
  onValueChange={set_weight}
/>
```

`icon` is before the text. `trailing` is after the text: a unit, a key or a small button. `clearable` adds a button that removes the text.

**Do**

- Put the input in a Field, or give it an `aria-label`.
- Write the unit in `trailing`, and not in the label.

**Do not**

- Do not use the placeholder as the label. It goes away when the person types.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/input)
