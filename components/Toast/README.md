A toast tells the person that an action is complete.

```tsx
import { Button, Toast } from 'opaline';

<Toast
  open={is_open}
  onOpenChange={set_open}
  action={<Button size="sm" onClick={undo_remove}>Undo</Button>}
>
  The cut is removed.
</Toast>
```

The toast closes after 8 seconds. It stays while a person points at it or has the focus on its button. A screen reader reads the message.

**Do**

- Write one short sentence.
- Give an “Undo” action when an action removes something.
- Keep the toast in the page when it is closed. The screen reader then hears the next message.

**Do not**

- Do not use a toast for an error. Put the error near its cause.
- Do not open a toast while a dialog is open. The person cannot press its button.

Opaline adds this component. Glisse does not have it.
