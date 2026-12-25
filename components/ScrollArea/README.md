A scroll area moves its content below a bar, and the content goes soft there.

```tsx
import { ScrollArea, Toolbar } from 'opaline';

<div className="cut_window">
  <Toolbar className="cut_bar" aria-label="Cutting list" items={tools} />
  <ScrollArea bar={60}>…</ScrollArea>
</div>
```

```css
.cut_window { position: relative; display: flex; flex-direction: column; block-size: 320px; }
.cut_bar { position: absolute; inset: 0 0 auto; z-index: 1; }
```

`bar` is the height of the bar at the top. `foot` is the height of the bar at the bottom.

**Do**

- Put the bar above the area with `position: absolute`.
- Give the area `tabIndex={0}` and an `aria-label` when it has no control in it. A person can then move it with the keyboard.

**Do not**

- Do not put a bar of glass above content that moves without a scroll area. The glass shows only the stone, and the content goes away at its border.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/scroll-area)
