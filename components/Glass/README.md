Glass is a pane or a lens that bends the stone behind it.

```tsx
import { Glass } from 'opaline';

<Glass variant="regular" className="cut_card">
  <h2 className="heading">Blue ridge 7</h2>
  <p className="body">The vein goes from corner to corner.</p>
</Glass>
```

The `border-radius` in your CSS gives the shape. A circle is a lens.

| `variant` | Use it for |
| --- | --- |
| `regular` | Text of all sizes. This glass has the most frost. |
| Not set | Short text in `ink`. The controls have this glass. |
| `clear` | A lens, or large text. This glass has almost no frost. |

| Property | Function |
| --- | --- |
| `--lg-glass` | The tint. |
| `--lg-blur` | The frost, in px. |
| `--lg-glass-bend` | How far the rim bends the stone. |
| `--lg-glass-depth` | The width of the bevel. 1 makes a dome. |
| `--lg-glass-dispersion` | How much the rim separates the colors. |
| `--lg-glass-zoom` | How much the glass magnifies the stone. |
| `--lg-rim-shine` | The light on the rim, from 0 to 1. |

**Do**

- Set the width, the padding and the `border-radius` in your CSS. Use `radius_card` for a pane.
- Set `interactive` on glass that a person presses or drags.

**Do not**

- Do not put one control alone on a pane. Each control is glass.
- Do not set `background`, `border`, `box-shadow` or `backdrop-filter` on glass. Use the properties above.
- Do not set `translate` or `scale` on `interactive` glass. Glisse uses them when a person presses the glass.
- Do not put a pane on a pane. Use a List or a line.

[Glisse lists all props of this component.](https://glisse.kelvinzhang.ca/docs/components/glass)
