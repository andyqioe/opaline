A combobox is a text field with a list of the values that agree with the text.

```tsx
import { Combobox } from 'opaline';

<Combobox
  aria-label="Origin"
  placeholder="Origin of the stone"
  items={[{ value: 'Queensland' }, { value: 'Wollo' }]}
  empty="No origin has this name."
  value={origin}
  onValueChange={set_origin}
/>
```

`onValueChange` gives `null` when the person removes the text.

**Do**

- Use it for a list with more than seven values.
- Write in `empty` what the person sees when no value agrees.

**Do not**

- Do not use it for free text. It takes only the values in `items`. Use an Input.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/combobox)
