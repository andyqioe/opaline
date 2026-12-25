A segmented control changes between a small number of views or values.

```tsx
import { SegmentedControl } from 'opaline';

<SegmentedControl
  aria-label="Part of the stone"
  items={[{ value: 'vein', label: 'Vein' }, { value: 'field', label: 'Field' }]}
  value={part}
  onValueChange={set_part}
/>
```

Hold the mark, and it becomes a lens that goes with the finger.

**Do**

- Use two to four segments, with one or two words in each.
- Give the group an `aria-label`.

**Do not**

- Do not use a segment to start an action. Use a Button.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/segmented-control)
