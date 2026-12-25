A search field finds items while the person types.

```tsx
import { SearchField } from 'opaline';

<SearchField
  aria-label="Search the cuts"
  placeholder="Search the cuts"
  value={query}
  onValueChange={set_query}
/>
```

The field has a search icon and a button that removes the text. It takes all props of an Input.

**Do**

- Change the list at each letter.
- When no item agrees with the text, write that: “No cut has this name.”

**Do not**

- Do not add a “Search” button.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/search-field)
