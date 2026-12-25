A radio group shows all values and takes one of them.

```tsx
import { RadioGroup } from 'opaline';

<RadioGroup
  aria-label="Direction of the cut"
  items={[{ value: 'vein', label: 'Follow the vein' }, { value: 'field', label: 'Follow the field' }]}
  value={direction}
  onValueChange={set_direction}
/>
```

`orientation="horizontal"` puts the values in one row.

**Do**

- Use it for two to five values that a person must compare.
- Select one value before the person sees the group.

**Do not**

- Do not use it for more than five values. Use a Select.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/radio-group)
