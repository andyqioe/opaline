A checkbox selects one or more items of a set.

```tsx
import { Checkbox } from 'opaline';

<label><Checkbox checked={is_set} onCheckedChange={set_is_set} />Blue ridge 7</label>
<label><Checkbox indeterminate />All cuts</label>
```

`indeterminate` shows that only some of the items are selected.

**Do**

- Put the checkbox and its text in one `label`. A press on the text then changes the box.
- Write the text for the selected state.

**Do not**

- Do not use a checkbox for a setting that starts immediately. Use a Switch.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/checkbox)
