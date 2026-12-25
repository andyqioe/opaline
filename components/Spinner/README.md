A spinner shows that work continues, when you do not know the time that remains.

```tsx
import { Spinner } from 'opaline';

<Spinner aria-label="The GPU carves the stone" />
```

`size` is `sm`, `md` or `lg`: 16, 20 or 32 px.

**Do**

- Show a spinner only when the work takes more than one second.
- Write in the `aria-label` what the person waits for.

**Do not**

- Do not put a spinner in a button. Set `loading` on the Button.
- Do not use a spinner when you know how much is complete. Use Progress.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/spinner)
