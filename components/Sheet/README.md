A sheet comes from the bottom of the window and shows more tools for the view above it.

```tsx
import { Button, Sheet } from 'opaline';

<Sheet
  open={is_open}
  onOpenChange={set_open}
  title="Tune the lens"
  action={<Button variant="filled" onClick={close_sheet}>Done</Button>}
  snapPoints={[0.5, 0.9]}
>
  …
</Sheet>
```

A person moves the sheet with a finger, and pulls it down to close it. `snapPoints` are the heights where it stays. Without them, the sheet is as high as its content.

**Do**

- Use a sheet when the person must see the view while the sheet is open.
- Give the sheet a `title`, or an `aria-label`.

**Do not**

- Do not put a long form in a sheet. Use a Modal.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/sheet)
