A slider sets a value that does not need to be exact.

```tsx
import { Slider } from 'opaline';

<Slider
  aria-label="Aperture of the lens"
  aria-valuetext={`f/${aperture}`}
  min={1.4}
  max={16}
  step={0.1}
  value={aperture}
  onValueChange={set_aperture}
/>
```

The arrow keys move the thumb one step.

**Do**

- Show the value as text near the slider.
- Set `aria-valuetext` when the value has a unit.
- Show the effect while the person moves the thumb.

**Do not**

- Do not use a slider for a value that must be exact. Use an Input or a Stepper.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/slider)
