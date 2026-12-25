# Opaline

Glass components for React, over an opal that the GPU draws.

![The glass bench in the light theme. A round lens bends the fire of the opal.](docs/images/lens_light.jpg)

- **The stone.** Code draws a blue opal with WebGL2. Bragg’s law gives each crystal plate its color, so the fire changes when the light tilts.
- **The glass.** The components come from [Glisse](https://glisse.kelvinzhang.ca), an implementation of Apple’s Liquid Glass for the web. Each component bends the opal behind it.
- **29 components.** Glisse has 23. Opaline adds Stone, Icon, Field, List, Badge and Toast.
- **No work at rest.** The GPU draws only when something changes.

For iPhone and iPad, use [Opaline for SwiftUI](https://github.com/andyqioe/opaline-swiftui). Both versions draw the same stone.

| Black opal | Light opal |
| --- | --- |
| ![The glass bench in the dark theme](docs/images/lens_dark.jpg) | ![A cutting list on a pane of glass](docs/images/cuts_light.jpg) |

## Install

```sh
npm install github:andyqioe/opaline
```

npm builds the package in this step. You need Node 22.18 or later, and React 18 or later. The package `opaline` on npm is a different project.

## Use

Import the two style files one time. Then put one `Stone` first.

```tsx
import 'opaline/tokens.css';
import 'opaline/bundle.css';
import { Button, Glass, Stone } from 'opaline';

export function App() {
  return (
    <>
      <Stone />
      <Glass variant="regular" className="card">
        <h2>Blue ridge 7</h2>
        <Button variant="filled">Save the cut</Button>
      </Glass>
    </>
  );
}
```

Always set `data-theme` on the `html` element: `light` or `dark`.

The [brand guide](docs/README.md) has the rules for color, type, space, motion and voice. Each component has a guide and an example in [`components/`](components).

## Components

| | | |
| --- | --- | --- |
| ![Button](docs/images/part_Button.jpg) [Button](components/Button/README.md) | ![TabBar](docs/images/part_TabBar.jpg) [TabBar](components/TabBar/README.md) | ![Toolbar](docs/images/part_Toolbar.jpg) [Toolbar](components/Toolbar/README.md) |
| ![Slider](docs/images/part_Slider.jpg) [Slider](components/Slider/README.md) | ![Switch](docs/images/part_Switch.jpg) [Switch](components/Switch/README.md) | ![Menu](docs/images/part_Menu.jpg) [Menu](components/Menu/README.md) |
| ![Combobox](docs/images/part_Combobox.jpg) [Combobox](components/Combobox/README.md) | ![Dialog](docs/images/part_Dialog.jpg) [Dialog](components/Dialog/README.md) | ![Field](docs/images/part_Field.jpg) [Field](components/Field/README.md) |
| ![List](docs/images/part_List.jpg) [List](components/List/README.md) | ![Sidebar](docs/images/part_Sidebar.jpg) [Sidebar](components/Sidebar/README.md) | ![Sheet](docs/images/part_Sheet.jpg) [Sheet](components/Sheet/README.md) |

Also: Badge, Checkbox, ContextMenu, Glass, Icon, Input, Modal, Progress, RadioGroup, ScrollArea, SearchField, SegmentedControl, Select, Spinner, Stepper, Stone and Toast.

## On a phone

| Lens | Cutting list | Sheet |
| --- | --- | --- |
| ![The round lens on a phone](docs/images/phone_lens.jpg) | ![The cutting list on a phone](docs/images/phone_cuts.jpg) | ![A sheet that tunes the lens](docs/images/phone_sheet.jpg) |

## How a frame starts

1. `stage.ts` listens for a change: a pointer, a scroll, a new size or a CSS transition.
2. `optics.ts` reads the values of the stone from CSS.
3. `renderer.ts` draws the stone on a hidden WebGL2 canvas. `stage.ts` copies the image to the canvas on the page.
4. The canvas on the page has the attribute `data-glisse-backdrop`. Glisse bends this canvas in each glass.

When nothing changes, no frame starts. The canvas keeps its image when the browser closes the GPU context. The next change opens a new context.

The renderer has three passes:

| Pass | Runs when | Function |
| --- | --- | --- |
| `carve` | The view has a new size | Makes layers of crystal plates. Each plate has a tilt and a sphere diameter. |
| `light` | The light or the theme changes | Bragg’s law gives each plate its color. |
| `lens` | The light, the theme or the focus changes | Shows the stone through a macro lens with a small depth of field. |

## Change the code

```sh
git clone https://github.com/andyqioe/opaline.git
cd opaline
npm install            # Also writes dist/.
npm run build          # Writes dist/ again.
npm run check          # Checks the types.
npm test               # Runs all tests. Build the project first.
npm run screenshots    # Takes the pictures of this file. Build the project first.
```

The tests and the screenshots need a browser. Install it one time with `npx playwright install chromium`.

Open `dist/index.html` through a local web server to see the glass bench, for example `npx http-server dist`.

| Path | Function |
| --- | --- |
| `tokens.json` | The only source of the colors, sizes, type styles and glass values. |
| `src/` | The stone, its GPU code, and the six components that Glisse does not have. |
| `styles/` | The CSS of these components. `glisse.css` has the changes to Glisse. |
| `components/` | A guide and an example for each component. The bench and the previews use the same example. |
| `demo/` | The glass bench. |
| `docs/` | The brand guide and the pictures. |
| `fonts/` | Geologica, with its license. |
| `test/` | The tests, and the script that takes the screenshots. |
| `tools/` | The build. |

### How Opaline changes Glisse

Opaline contains Glisse 1.0.2. It makes three types of change:

- **Values.** The names in `tokens.json` that start with `lg-` are properties of Glisse.
- **CSS.** `styles/glisse.css` has the changes that are not only a value.
- **One line of code.** Glisse cannot know when a canvas changes, so it draws its glass again in each frame. The stone writes the number of its image in `data-frame`. With the line in `tools/plugins.mjs`, Glisse draws only when this number is new.

Some of these properties are not in the documents of Glisse. For this reason, the version of Glisse is exact. Before you use a new version, run all tests. The build stops if the line of code is different, and a test fails if a property is missing.

### Decisions

| Decision | Reason |
| --- | --- |
| Use Glisse, and do not copy its code | It has 23 components with good keyboard and screen reader support. The author maintains it. |
| Include Glisse in the built files | The one line of code is different. |
| Add only six components | Glisse has no field, list, badge, toast or icon. The stone is the material of this system. |
| WebGL2, not WebGPU | More browsers and older devices have it. The stone needs no compute pass. |
| One canvas for the stone, one for the glass | Glisse draws the glass with its own GPU context. It can read a canvas, but not a texture of a different context. |
| Code draws the stone | It has no image to load. It is sharp at each size, and its light can move. |
| CSS holds all values of the stone | A designer can change the stone without JavaScript. A CSS transition animates it. |
| Text on glass has a contrast of 4.5:1 or more | A person must be able to read all text. Text of 24 px or more has 3:1 or more. |
| Names in snake_case | Only the components and the props of Glisse keep their names. |

### Tests

The tests run in headless Chromium with a software GPU.

| File | Function |
| --- | --- |
| `text.test.ts` | Measures the contrast of all text in the pixels, in both themes: each example, and the pages of the bench for three light angles. |
| `stone.test.ts` | A page at rest, a lost GPU context, StrictMode, less motion. Also the text without WebGL2, with more contrast and with the colors of the system. |
| `bench.test.ts` | Uses the bench as a person does, on a desktop and at phone width. |
| `access.test.ts` | Examines the examples and the bench with axe. |
| `toast.test.ts` | The time that a message stays on the page. |
| `module.test.ts` | An app imports the module. |
| `tokens.test.ts`, `spectrum.test.ts` | The tokens, and the color of each wavelength. |

Not tested: a real GPU, Safari, Firefox and a screen reader. Glisse uses a different method to blur the content below a bar in Safari.

## Licenses

Opaline has the [MIT license](LICENSE). It contains work of other people, with these licenses:

- [Glisse](https://github.com/0kzh/glisse): MIT, Copyright (c) 2026 Kelvin Zhang. The build writes the notice into the files that contain Glisse.
- [PCG3D](https://github.com/markjarzynski/PCG3D): MIT, Copyright 2020 Mark Jarzynski and Marc Olano. The noise in the stone uses this hash function. The notice is in [`noise.glsl`](src/shaders/noise.glsl).
- Geologica: [SIL Open Font License](fonts/OFL.txt), Copyright 2020 The Geologisk Project Authors.
