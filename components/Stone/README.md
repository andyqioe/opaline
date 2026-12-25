The stone is the opal behind the page. Each glass on the page bends the light of this opal.

```tsx
import { Stone } from 'opaline';

<Stone />
<Stone is_boxed style={{ '--stone_focus': 0 }} />
```

Put one `Stone` on the page. It fills the window and stays behind the content. With `is_boxed`, it fills its container.

| Property | Default | Function |
| --- | --- | --- |
| `--stone_tone` | 1 in the light theme, 0 in the dark theme | Body tone. 1 is a light opal and 0 is a black opal. |
| `--stone_blur` | 1 | Opening of the lens. A larger value makes the field softer. 0 makes all of the stone sharp. |
| `--stone_focus` | 1 | 1 has the vein in focus. 0 has all of the stone out of focus. |
| `--stone_veil` | One value for each theme | Color of the light that the milky stone scatters. |

**Do**

- Set these properties with `style` or in a CSS class. The browser animates them.
- Keep each glass fully on the stone. Glass that goes past the border of the stone does not bend it.

**Do not**

- Do not put text on the stone. Put the text on glass.
- Do not move the stone. Only the light moves.

Opaline adds this component. Glisse does not have it.
