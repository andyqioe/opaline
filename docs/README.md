Opaline is a glass design system for React. Its components are the components of [Glisse](https://glisse.kelvinzhang.ca), and a GPU draws an opal behind them. The glass of each component bends the light of this opal.

## Start

Install Opaline in your React app. The package `opaline` on npm is a different project.

```sh
npm install github:andyqioe/opaline
```

Import the two style files one time. Then put one `Stone` first.

```tsx
import 'opaline/tokens.css';
import 'opaline/bundle.css';
import { Button, Stone } from 'opaline';

export function App() {
  return (
    <>
      <Stone />
      <Button variant="filled">Save the cut</Button>
    </>
  );
}
```

A page without a bundler loads the files with these tags. All components are then in `window.Opaline`.

```html
<html lang="en" data-theme="light">
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">

<div id="root"></div>
<script src="components/lib/react.production.min.js"></script>
<script src="components/lib/react-dom.production.min.js"></script>
<script src="components/bundle.js"></script>
```

Always set `data-theme` on the `html` element: `light` or `dark`. Without it, Glisse uses the theme of the system and Opaline uses the light theme.

## Principles

**The glass needs the stone.** Glass is only visible when it bends something. Let the stone show in each view, and keep a minimum of one third of the first view without glass.

**The stone does not move. The light moves.** The pointer and the scroll position tilt the light, and the fire changes its color. Do not add an animation that runs without the person.

**Focus is focus.** When a dialog opens, the stone goes out of focus. Use blur to show what is not important now.

**Text is on glass.** Do not put text on the stone. The tint of the glass keeps the text readable, and the stone does not.

## Components

Opaline has 23 components from Glisse. It adds six: Stone, Icon, Field, List, Badge and Toast.

| The person must | Use |
| --- | --- |
| Start an action | Button |
| Find more actions | Menu, or ContextMenu for a secondary click |
| Go to one of two to five places | TabBar |
| Go to one of many places | Sidebar |
| Set one thing on or off, with an immediate effect | Switch |
| Select things in a form or a list | Checkbox |
| Select one of two to five values | SegmentedControl |
| Select one value from a short list | Select or RadioGroup |
| Find one value in a long list | Combobox |
| Set a value in a range | Slider, or Stepper for small steps |
| Answer one question | Dialog |
| Complete a form | Modal |
| Tune the view and see it at the same time | Sheet |

Three rules apply to all of them:

- Set the content with props and `items`. Do not change the CSS of a component.
- Use `onValueChange`, `onCheckedChange` and `onOpenChange`. There is no `onChange`.
- Put content that scrolls below a bar in a ScrollArea, and set `bar` to the height of the bar.

## Glass

Each control is glass, so it needs no pane. Make a pane with Glass only for text, a list or a form.

| `variant` | Use it for |
| --- | --- |
| `regular` | A pane with text of all sizes |
| Not set | A pane with short text in `ink` |
| `clear` | A lens, or text of 24 px or more |

The `border-radius` gives the shape, and a circle makes a lens. The properties that start with `--lg-` tune the glass:

```css
.my_lens {
  --lg-blur: 0px;
  --lg-glass: rgb(255 255 255 / 0.03);
  --lg-glass-bend: 1.7;
  --lg-glass-depth: 0.6;
  --lg-glass-zoom: 1.25;
  inline-size: 220px;
  aspect-ratio: 1;
  border-radius: 50%;
}
```

- Do not put a pane on a pane. Glass on glass becomes a flat layer.
- Do not set `background`, `border`, `box-shadow` or `backdrop-filter` on glass.
- Keep glass away from the left and right sides of the window. Glass that the window cuts does not bend the stone.

## Color

- Use the `light` theme by default. It is a light opal: a milky blue stone.
- Use the `dark` theme for low light. It is a black opal: the same fire on a dark stone.
- Set text in `ink`. Set help text and captions in `ink_soft`.
- Use `lg-fill` for one primary action in each view. It also marks what is selected or complete.
- Use `good`, `warn` and `bad` for status text on a `regular` pane. Always add an icon and a word.
- Use the six `fire_…` colors for charts and marks. Each one is the color of one sphere diameter in the stone. Do not use them for text.

The names that start with `lg-` are properties of Glisse. Change a value there, and all components change.

## Type

Opaline has one family, Geologica. Its sharpness axis follows the lens: titles have sharp letters and small text has soft letters.

- Use `display` for the title of the first view on a wide screen.
- Use `title` one time in each other view, and in place of `display` on a phone.
- Use `heading` for the title of a pane.
- Use `figure` for one large number with its unit.
- Use `body` for sentences. Keep a line at 66 letters or fewer.
- Use `label` for the labels that you write on a pane, and `note` for help text and captions.

A Glisse component sets the size of its own text. Do not change it.

Write titles and labels in sentence case.

## Space and shape

- Put `space_2` between a label and its control, `space_4` between fields and `space_5` between panes.
- Use `space_4` as the side margin on a phone.
- Use `radius_card` for a pane. Controls have round ends, as `radius_pill`.
- Controls are 28 px, 32 px or 40 px high. Use `size="lg"` for the primary action of a view.

## Motion

Glisse moves its components: a press lifts the glass, and a thumb that a person holds becomes a lens. Do not add a second animation to a component.

The stone has two times. A change of focus takes 420 ms, and a change of theme takes 900 ms.

When a person asks for less motion, the light does not follow the pointer and the stone changes immediately.

## Voice

Write short sentences in the active voice. Say what the control does.

- Buttons start with a verb: “Save the cut”, “Copy the CSS”.
- The toast repeats the verb: “The cut is saved.”
- An error tells the person what to do: “Enter a number, for example 4.20.”
- A question names the result: “Remove this cut?”

Do not use exclamation marks, emoji or “Oops”.

## Icons

Opaline has 15 icons. They have a 20 px grid, a line of 1.75 px and sharp corners.

```tsx
<Button icon={<Icon name="copy" />}>Copy the CSS</Button>
```

An icon has the color of the text near it. A control that has only an icon needs an `aria-label`.

## Access

- Text on glass has a contrast of 4.5:1 or more, and large text has 3:1 or more. A test measures the pixels behind each text. If you change a tint, do this test again.
- Give an `aria-label` to each control that has no visible label. A Menu always needs one.
- Do not remove the focus ring.
- When a person asks for less transparency or more contrast, the glass becomes a solid surface.
- When the system sets the colors, the stone goes away and the controls show their borders.

## Speed

- The GPU draws only when something changes. A page at rest has no GPU work.
- A tilt of the light draws the stone and all visible glass. Keep the number of panes in a view small.
- A browser without WebGL2 shows a CSS stone and CSS glass. All components work without the GPU.

## Credits

[Glisse](https://github.com/0kzh/glisse) is the work of Kelvin Zhang, with the MIT license. The typeface Geologica has the SIL Open Font License.
