---
name: illustrations
description: Sergio's hand-drawn monochrome line illustrations and mascots, and the image prompt that makes more in the same style. Use when an interface needs an illustration, empty state art, a mascot, a file-type drawing or spot art, or when generating new ones.
---

# Illustrations

Monochrome hand-drawn line art with no background, made with GPT Image 2.6 Flare (`gpt-image-2.6-flare`).

## Icon or illustration

- **Use an icon to name one thing.** A setting, list item, card or category, at 24 to 64px beside its name. Every item in a list can have one.
- **Use a large icon for a short message.** A confirmation or a finished step, such as Email sent, at 64 or 96px above the text.
- **Use an illustration where there is nothing else to look at.** Empty pages and panes, error pages and the top of a page. Show one per page or pane, never one per item.
- **Use Lucide inside controls.** Buttons, menus and fields, at 16px.
- **Do not put an icon and an illustration side by side.** One picture is enough for one message. Pick the one that fits the place.
- **Leave both out when the words are enough.** Tables, forms and long text rarely need a picture.

## Drawing rules

- **Draw one subject.** You should understand it in a second. Draw it flat, seen from the front.
- **Use lines only.** Do not add fills, shapes or ground, so the page shows through.
- **Use one brush.** A heavy black line, a little shaky, with bumpy edges and round ends.
- **Use simple forms, repeated or alone.** Nine hands, a row of keys, one tangled line. Literal single objects turn into clip art.
- **Make it cute but still fit for business software.** People and characters have two dot eyes and no mouth. Everyday things can be characters, with thin legs and little feet.
- **Use one color.** The page colors the drawing with `--foreground`, so it follows light and dark.

## Drawings you already have

Use one of these before drawing a new one. Each is at `https://design.a5o.dev/illustrations/<name>.png`; see them at [design.a5o.dev/illustrations](https://design.a5o.dev/illustrations). The full-size files are in [assets/raw/](assets/raw/). Copy a smaller one from the site into the project's `public/illustrations/`.

| Group | Names |
| --- | --- |
| Mascots | `knot`, `page`, `cursor`, `papers`, `folders` |
| Files | `file-pdf`, `file-sheet`, `file-image`, `file-audio`, `file-video`, `file-code`, `file-archive`, `file-upload`, `file-deleted` |
| People | `hands`, `face`, `brain`, `crowd`, `crowd-ring`, `crowd-busts`, `crowd-huddle`, `crowd-hands`, `crowd-queue` |
| Objects | `shapes`, `foundations`, `screens`, `envelopes`, `bubbles`, `bars`, `chart`, `network`, `keys` |
| Lines | `tangle`, `untangle`, `loop` |

## The prompt

Change only the subject. Keep the rest word for word, and always attach the reference images: the words alone don't hold the line.

```text
Subject: <what is drawn, with counts and arrangement>

Line: exactly the line of the first attached drawing: heavy solid black ink,
shaky, bumpy edges, thickness that swells and pinches. Use that image only for
the line quality, not its contents.
Style: a loose hand sketch, flat and seen from the front, extremely simple, calm
and endearing but grown-up enough for business software. People and characters
have two small solid dot eyes and no mouth, never a smile.
Lines only, nothing filled in except the dot eyes. Fully transparent background,
clear margin on every side. No color, shading, hatching, text, animals or jokes.
```

## Reference images

| Attach | When |
| --- | --- |
| [assets/raw/hands.png](assets/raw/hands.png) | always, first |
| [assets/raw/page.png](assets/raw/page.png) | second, for anything with eyes or legs. Add `Match the second image in cuteness and proportions.` to the subject |

Always attach these two, not the last output, so the set doesn't drift. Don't use another company's artwork as a reference.

## Subjects that work

| Kind | Subject |
| --- | --- |
| Character | one computer mouse pointer mascot, the classic arrow tilted to the upper left, with two dot eyes, thin short legs and three short click lines at the tip |
| Characters | three folder mascots in a staggered row, one leaning |
| Person | a single face: an open head outline, one line for the nose, two dot eyes, no mouth |
| People | eight small heads in an open circle, each with different hair |
| Objects | a row of five different old keys hanging from one wandering line |
| Line | one long line that starts as a tangle and relaxes into a straight line |

Make one subject per request. A sheet of several at once comes out generic.

## Settings

`images.edit` with `model: "gpt-image-2.6-flare"`, `quality: "high"`, `background: "transparent"`, `output_format: "png"`, `size: "1536x1024"`. `low` is fine for drafts.

## Putting it on a page

The design system's `Illustration` (in `feedback.tsx`) draws the PNG as a mask over the text color, and `Empty` takes the same file as `art`. Never put it in an `<img>`: black lines vanish in dark mode.

```tsx
<Illustration src="/illustrations/folders.png" />
```

Never serve the full-size file. Trim the transparent margin and keep the longest side at 640px, which is sharp at both sizes below. In the design system repository, put the full-size PNG in `assets/raw/` and run `bun run illustrations`.

## Sizes

There are two, set by `size` on `Illustration`. Don't size art with classes.

| Size | Box | For |
| --- | --- | --- |
| `md` (default) | 192 by 128 | empty states, error pages, page openers |
| `sm` | 96 by 96 | beside a heading |

## Check before using

- Does it read at 160px wide? Very wide rows shrink a lot.
- Same line weight as the rest, nothing filled in, no mouths?
- Count fingers and repeated items.
