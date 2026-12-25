A button starts one action.

```tsx
import { Button, Icon } from 'opaline';

<Button variant="filled" onClick={save_cut}>Save the cut</Button>
<Button onClick={compare_cuts}>Compare</Button>
<Button destructive onClick={ask_remove}>Remove the cut</Button>
<Button icon={<Icon name="copy" />} aria-label="Copy the values" onClick={copy_values} />
```

| Prop | Function |
| --- | --- |
| `variant="filled"` | The primary action. Without it, the button is clear glass. |
| `destructive` | Red glass, for an action that removes something. |
| `icon` | An icon before the label. A button with only an icon is round. |
| `loading` | Shows a spinner in the button and ignores each press. |
| `size` | `sm` is 28 px high, `md` is 32 px and `lg` is 40 px. |

**Do**

- Use one `filled` button in each view.
- Start the label with a verb: “Save the cut”.
- Ask with a Dialog before an action that removes something.

**Do not**

- Do not disable a button while the page does the work. Set `loading`.
- Do not use a button to open a different page. Use a link.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/button)
