A dialog asks one question and waits for the answer.

```tsx
import { Button, Dialog } from 'opaline';

<Dialog
  open={is_open}
  onOpenChange={set_open}
  title="Remove this cut?"
  description="This removes “Blue ridge 7” from the list."
  actions={<>
    <Button onClick={close_dialog}>Keep it</Button>
    <Button destructive onClick={remove_cut}>Remove</Button>
  </>}
/>
```

An open dialog takes the focus of the lens, and the stone goes soft.

**Do**

- Name the result in the title: “Remove this cut?”
- Name the action on the button, and not “OK”.
- Set `dismissible={false}` only when the person must give an answer.

**Do not**

- Do not use a dialog to say that an action is complete. Use a Toast.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/dialog)
