---
name: icons
description: Sergio's hand-drawn monochrome SVG icons, and how to draw more with the same shaky ink line. Use when an interface needs an icon at 24px or larger, such as for navigation, a setting, a list item, card or category, or when drawing new icons in this style.
---

# Icons

Small drawings of interface symbols and everyday things, with the same line as the illustrations. Each one is made from a few pen strokes. A script inks the strokes, so every icon gets the same shaky line, and writes it as an SVG file and as a React component.

## Icon or illustration

- **Use an icon to name one thing.** A setting, list item, card or category, at 24 to 64px beside its name. Every item in a list can have one.
- **Use a large icon for a short message.** A confirmation or a finished step, such as Email sent, at 64 or 96px above the text.
- **Use an illustration where there is nothing else to look at.** Empty pages and panes, error pages and the top of a page. Show one per page or pane, never one per item.
- **Use Lucide inside controls.** Buttons, menus and fields, at 16px.
- **Do not put an icon and an illustration side by side.** One picture is enough for one message. Pick the one that fits the place.
- **Leave both out when the words are enough.** Tables, forms and long text rarely need a picture.

## Icons you already have

Use one of these before drawing a new one. In React, import the component: `Ink` and then the name, so `arrow-left` is `InkArrowLeft`. The SVG is at `https://design.a5o.dev/icons/<name>.svg`. See them all at [design.a5o.dev/icons](https://design.a5o.dev/icons).

| Group | Names |
| --- | --- |
| Arrows | `arrow-left`, `arrow-right`, `arrow-up`, `arrow-down`, `chevron-left`, `chevron-right`, `chevron-up`, `chevron-down` |
| Actions | `plus`, `minus`, `check`, `close`, `undo`, `redo`, `refresh`, `more` |
| Sharing | `copy`, `link`, `external-link`, `share`, `download`, `upload`, `send`, `save` |
| Views | `menu`, `sidebar`, `window`, `grid`, `list`, `layers`, `expand`, `collapse` |
| Controls | `settings`, `sliders`, `filter`, `sort`, `eye`, `eye-closed`, `pin`, `bookmark` |
| Status | `info`, `help`, `warning`, `success`, `error`, `blocked`, `shield`, `hourglass` |
| People | `person`, `people`, `add-person`, `man`, `woman`, `profile`, `log-in`, `log-out` |
| Messages | `message-bubble`, `message-bubbles`, `speech-bubble`, `inbox`, `envelope`, `bell`, `thumbs-up`, `thumbs-down` |
| Media | `play`, `pause`, `stop`, `volume`, `mute`, `image`, `video`, `music` |
| Web | `globe`, `cloud`, `wifi`, `server`, `terminal`, `code`, `branch`, `cursor` |
| Data | `bar-chart`, `line-chart`, `pie-chart`, `database`, `package`, `map-pin`, `flag`, `history` |
| Work | `file`, `folder`, `trash`, `calendar`, `clipboard`, `notebook`, `pencil`, `paperclip` |
| Devices | `laptop`, `phone`, `headphones`, `camera`, `microphone`, `mouse`, `battery`, `plug` |
| Money | `card`, `banknote`, `coins`, `wallet`, `receipt`, `shopping-bag`, `gift`, `tag` |
| Currency | `dollar`, `cent`, `euro`, `pound`, `yen`, `won`, `rupee`, `lira` |
| Home | `house`, `key`, `lock`, `lamp`, `mug`, `plant`, `clock`, `umbrella` |
| Travel | `backpack`, `suitcase`, `passport`, `ticket`, `map`, `compass`, `sunglasses`, `tent` |
| Clothes | `t-shirt`, `sweater`, `jacket`, `pants`, `socks`, `sneaker`, `cap`, `beanie` |
| Town | `basket`, `utensils`, `bus`, `car`, `bicycle`, `plane`, `first-aid`, `store` |
| Everyday | `search`, `light-bulb`, `heart`, `star`, `sun`, `moon`, `sparkles`, `lightning`, `flame` |
| Food and drink | `pizza`, `beer`, `ice-cream` |
| Health | `pill`, `stethoscope`, `dumbbell`, `baby-bottle` |
| Places | `landmark`, `hotel`, `fuel`, `train`, `trees` |
| Leisure | `clapperboard`, `gamepad`, `tv`, `party-popper`, `flower`, `paw-print` |
| Jobs | `briefcase`, `book-open`, `graduation-cap`, `scissors`, `wrench` |
| Spending | `shopping-cart`, `piggy-bank`, `trending-up`, `handset` |

## Drawing rules

- **Draw one thing.** People should be able to name it at 24px, without a label.
- **Draw it flat, from its best-known side.** A shirt lies flat, a shoe is seen from the side, a mug from the front. No perspective.
- **Use lines only.** No fills, shading or background. A dot is the only solid shape.
- **Use one pen.** The line is 3 units wide on every icon, and a little wider when it is shown at 24 or 32px. Never scale a drawing to make it fit, because that changes the line.
- **Keep the outline and one or two details.** Most icons take two to six strokes. A sneaker is an outline, a sole and two laces.
- **Keep the symbols people know.** A gear, a funnel and three lines already mean settings, filter and menu. Lucide is a good place to see which symbol goes with what. Take the idea and draw your own strokes.
- **Leave room between lines.** Keep them about 7 units apart, or they run together at 24px, where the line is widest.
- **Leave out words, logos and most faces.** People are seen from the side, like the Profiles illustration, and only `man`, `woman` and `profile` have eyes.
- **Use one color.** The strokes are `currentColor`, so the icon follows the text in light and dark.

## Draw a new one

1. **Set up the sheet.** It is 64 by 64 units. Keep the strokes between 5 and 59, and let the longest side fill that space.
2. **Write the strokes.** Each one is an SVG path, in the order you would draw it by hand: the outline first, then the details. Use plain, straight shapes and let the script add the shake.
3. **Ink it.** The script goes over every stroke twice, a little differently each time, so the line swells and pinches.
4. **Look at it.** Render it at 24 and 96px, on white and on black, next to three icons from the set. Use the wider line at 24px. Fix the strokes, never the SVG.

A mug has a body, a handle and two lines of steam:

```ts
mug: [
  "M8 23H45V49Q45 59 35 59H18Q8 59 8 49Z",
  "M45 31H50Q58 31 58 38.5T50 46H45",
  "M20 15Q15 10 20 5",
  "M34 15Q29 10 34 5",
],
```

Paths use capital `M L H V Q T C Z`, with one line per stroke. A path that ends in `Z` is closed. [scripts/pen.ts](scripts/pen.ts) has helpers for common shapes:

| Helper | Draws |
| --- | --- |
| `box(x, y, width, height, corner)` | a rounded rectangle. Corners of 3 to 6 suit most things |
| `round(x, y, radius)` | a circle, or an ellipse with a fourth value |
| `dot(x, y, radius)` | a solid dot. The radius is 1.1 unless you say, and at most 1.5 |
| `over(path)` | a closed shape in front. It hides the earlier strokes behind it, so nothing needs a fill |

[scripts/drawings.ts](scripts/drawings.ts) has the strokes of every icon. Start from the one closest to yours.

### In your own project

Put your strokes in a file that exports `drawings`, then ink them with [Bun](https://bun.sh). The paths here are from the folder of this skill.

```ts
import { box, over } from "<this skill>/scripts/pen";

export const drawings = {
  copies: [box(7, 6, 36, 44, 5), over(box(20, 15, 37, 44, 5))],
};
```

```sh
bun <this skill>/scripts/ink.ts components/icons my-drawings.ts --react  # React components
bun <this skill>/scripts/ink.ts public/icons my-drawings.ts              # SVG files
```

The components join the icons already in that folder.

### In the design system repository

Add the strokes to `scripts/drawings.ts` and the name to `icons` in `lib/sections.ts`. Then run `bun run icons`, which writes the SVG and the component, and `bun run registry`.

## The prompt

To have an agent draw icons, change only the subjects.

```text
Draw these icons for the a5o design system: <subjects>

Read the guide first: https://github.com/sergiosegrera/design-system/blob/main/skills/icons/SKILL.md
Write each icon as pen strokes on the 64 by 64 sheet, then ink them with the
guide's script. Don't write or edit the inked SVG by hand, and don't trace
another icon set.
Draw one thing per icon, flat and from its best-known side, with lines only.
Keep the outline and one or two details.
Then render every icon at 24px with the wider line from the guide, and at
96px, on white and on black, beside three icons from the set. Redraw any that
you can't name at 24px or that look heavier, lighter or busier than the
others. Show me the final sheet.
```

## Putting it on a page

Import the icons you need, the way you do from Lucide. An app ships only the ones it imports.

```tsx
import { InkBell, InkMug } from "@/components/icons";

<InkBell size="xs" />
<InkMug />
```

Every name starts with `Ink`, so an icon can sit beside its Lucide namesake: `Bell` is Lucide's and `InkBell` is this one. An icon is hidden from screen readers, so keep its name in text beside it.

Outside React, paste the SVG into the page. Never put it in an `<img>`: black lines vanish in dark mode.

### Adding icons to a project

In a shadcn project, add the whole set or a single icon:

```sh
bunx --bun shadcn@latest add @a5o/icons    # all of them
bunx --bun shadcn@latest add @a5o/ink-mug  # one, imported from "@/components/icons/mug"
```

## Sizes

There are five, set by `size` on any icon. Don't size icons with classes.

| Size | Box | Line | For |
| --- | --- | --- | --- |
| `xs` | 24px | `4.3` | settings, navigation and toolbars |
| `sm` | 32px | `3.5` | list items |
| `md` (default) | 48px | as drawn | cards and categories |
| `lg` | 64px | as drawn | a short message in a card, dialog or form |
| `xl` | 96px | as drawn | a short message on a page of its own |

At 24 and 32px the line as drawn is only about 1px on the screen, so the component sets a wider `stroke-width`. The SVG files have the line as drawn. When you paste one into a page at 24 or 32px, set the width yourself:

```css
.icon-24 path { stroke-width: 4.3; }
.icon-32 path { stroke-width: 3.5; }
```
