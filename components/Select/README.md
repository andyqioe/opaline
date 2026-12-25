A select takes one value from a short list.

```tsx
import { Select } from 'opaline';

<Select
  aria-label="Shape"
  items={[{ value: 'cabochon', label: 'Cabochon' }, { value: 'inlay', label: 'Inlay' }]}
  value={shape}
  onValueChange={set_shape}
/>
```

The browser shows its own list. On a phone, this is the list that the person knows.

**Do**

- Use it for three to seven values.
- Put the value that people use most as the first item.

**Do not**

- Do not use it for two values. Use a SegmentedControl or a Switch.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/select)
