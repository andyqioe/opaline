A switch changes one setting immediately.

```tsx
import { Switch } from 'opaline';

<label>Follow the pointer<Switch checked={is_following} onCheckedChange={set_following} /></label>
```

Hold the thumb, and it becomes a lens of clear glass.

**Do**

- Put the switch and its text in one `label`.
- Name the setting, and not the action: “Follow the pointer”.

**Do not**

- Do not use a switch that needs a “Save” button. Use a Checkbox.
- Do not change the text when the switch changes.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/switch)
