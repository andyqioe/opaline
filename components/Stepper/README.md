A stepper makes a small number larger or smaller, one step at a time.

```tsx
import { Stepper } from 'opaline';

<Stepper aria-label="Cuts from this stone" min={1} max={12} value={count} onValueChange={set_count} />
```

The stepper does not show the number. Write the number near it.

**Do**

- Set `min` and `max`. The button at a limit is then not active.
- Use it for a number that changes by a few steps.

**Do not**

- Do not use it for a large range. Use a Slider or an Input.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/stepper)
