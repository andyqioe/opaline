A modal holds a form or the settings in the middle of the window.

```tsx
import { Button, Field, Input, Modal } from 'opaline';

<Modal
  open={is_open}
  onOpenChange={set_open}
  title="New cut"
  footer={<>
    <Button onClick={close_modal}>Cancel</Button>
    <Button variant="filled" type="submit" form="cut_form">Add the cut</Button>
  </>}
>
  <form id="cut_form" onSubmit={add_cut}>
    <Field label="Name"><Input name="name" /></Field>
  </form>
</Modal>
```

The content moves below the title bar when it is higher than the window. `size="sm"` makes all controls in the modal small.

**Do**

- Put the primary button at the end of the footer.
- Keep the values when the person closes the modal by accident.

**Do not**

- Do not open a modal from a modal.
- Do not use a modal for one question. Use a Dialog.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/modal)
