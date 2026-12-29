# Rules

## Color

- **The interface stays black, white and grey.** Color carries meaning.
- **Brand blue is the brand color.** The same blue in light and dark, for the one thing on a screen that should stand out. In dark mode use it as a fill with white on it, not as text.
- **Focus and selection are light blue.** A thin accent-blue ring around the focused control, and a soft accent-blue fill behind selected text.
- **Accents are for content.** One Light and One Dark Darker, for charts, categories, code and tags. Not for buttons or control backgrounds, except a light tint on status tags and filters, and the focus ring.

## Type

- **Newsreader for headings of 24px and up.** Inter for the interface and numbers, Fragment Mono for code, paths, IDs and keys.
- **Reading text.** Paragraphs and descriptions are 12 on a 20px line (text-xs leading-5). Titles above them are 12 medium and section headings 14.
- **Interface text.** Controls are 14, or 12 when small. Timestamps, badges and keys are 12.
- **The smallest size.** 10 (text-xxs) is only for tiny decorative text, never anything you have to read to use the screen.
- **Spaced-out numbers.** Money, counts, dates and times use tabular figures with a little extra letter spacing.

## Spacing

- **A 4px grid.** Every gap and padding is 2, 4, 8, 12, 16, 24 or 32. 2 is only for stacked list rows.
- **Keep related things closer.** Space inside a group is always smaller than the space around it.
- **States never change size.** Loading, done and failed keep the same height, so nothing below them moves.
- **Edges line up.** Icons and text at the edge of a card sit on its padding, on both sides.
- **Four corner sizes.** 4 for checkboxes and keys. 8 for controls and blocks inside content. 12 for cards, menus and dialogs. Full for circles and switches.
- **One filled container per block.** A code block or card is a single rounded fill. Data tables fill only the header.
- **No gap between a title and its detail.** Line height separates them.
- **Fixed heights.** Controls are 32 by default, 28 when small and 36 when large. Small buttons and chips can be 24. File rows are 56.
- **No borders.** Separate with fill and space.
- **Only floating layers have a shadow.** Menus, dialogs and toasts get one light shadow. Cards, rows and tables stay flat.

## Touch

- **Tap targets are 44px.** On touch screens, small controls take taps across at least 44px without looking bigger (touch-target). Stacked rows and grids grow instead, so their targets do not overlap.

## Gestures

- **Anything you can swipe away follows two fingers too.** Swipe it the way it leaves. Content that can still scroll that way scrolls first. Every swipe has a click or key that does the same.
- **A handle is a small bar.** 4 by 32px, with a larger area to hit, and only that area is clickable.

## Width

- **Capped on a page, full in a pane.** Components keep a readable width by default. In a panel, column or pane that should be filled, pass fill. Do not override the cap with a class.

## Pointer

- **Anything clickable shows a pointer.** Options, menu items, tabs and labelled choices as much as buttons and links. Disabled ones do not.

## Sheets

- **A bottom sheet runs past the bottom of the screen.** It sits flush with the bottom edge, rounds only its top corners and carries on below, even when dragged up.

## Tooltips

- **Hold to read on touch.** Hovering shows a tip with a mouse. On a touch screen, holding the control shows it without pressing.

## States

- **An open control stays selected.** A select, menu or popover trigger keeps a selected fill for as long as what it opened is showing.

## Motion

- **Motion shows where something came from.** Popups grow from their trigger, toasts rise from the edge, and a selection slides to the new choice. Nothing moves just for decoration.
- **Short and eased out.** 150ms for popups, 200ms for things that move or resize, 300ms for toasts.
- **CSS only.** Transition from ui-sdk's data-starting-style and data-ending-style. No animation library.
- **Respect reduced motion.** Turn movement off when the person asks for less of it.

## Sound

- **Sound is off until asked for.** Give people a switch and remember the answer. Nothing may depend on hearing it.
- **Sounds answer actions.** Clicks, choices and results, and a very faint tick when the pointer moves between choices in a list. Never typing, scrolling or something merely appearing.
- **Quiet and short.** Under a third of a second. One sound per action.

## Editing

- **Edit in place.** One short value already on screen, easy to undo, that saves by itself.
- **Use an input field.** Creating something new, filling several values, needing a label or help text, or when a mistake is costly.
- **Same box in every state.** Hover shows a fill. Click selects the text, and a tap on touch places the cursor. Enter or clicking away saves, Escape cancels. An empty name goes back to the default.

## Scrolling

- **No native scrollbars.** A thin thumb appears only while scrolling or pointing at the area.
- **Fade where there is more.** A 32px fade on the edge with content past it, made by masking the content.
