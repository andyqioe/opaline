A progress bar shows how much of the work is complete.

```tsx
import { Progress } from 'opaline';

<Progress aria-label="Cuts that are set" value={2} max={3} />
<Progress aria-label="The GPU carves the stone" />
```

`max` is 1 when you do not set it. Without a `value`, the bar shows that the work continues.

**Do**

- Write the value as text near the bar: “2 of 3”.
- Give the bar an `aria-label`.

**Do not**

- Do not let the bar go back.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/progress)
