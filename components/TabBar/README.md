A tab bar changes between the primary views of an app.

```tsx
import { Icon, TabBar } from 'opaline';

<TabBar
  aria-label="Sections"
  items={[
    { value: 'lens', label: 'Lens', icon: <Icon name="lens" /> },
    { value: 'cuts', label: 'Cuts', icon: <Icon name="stone" /> },
  ]}
  value={view}
  onValueChange={set_view}
/>
```

Hold a tab and move to the side. The mark becomes a lens that goes with the finger.

**Do**

- Use two to five tabs. Give each tab an icon and one word.
- Put the bar at the bottom of a phone view.
- Set `href` on a tab that opens a different page.

**Do not**

- Do not use a tab bar for the views of one pane. Use a SegmentedControl.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/tab-bar)
