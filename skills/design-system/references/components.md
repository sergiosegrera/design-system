# Components

All are in `assets/components/ui/`.

| File | Components |
| --- | --- |
| `book.tsx` | `Book` (`default` or `simple`, any house color, `textured`) |
| `button.tsx` | `Button` (variants primary, secondary, ghost, destructive, link, brand; sizes xs, sm, md, lg, icon; `loading`, `disabled`), `buttonClass`, `Kbd` |
| `form.tsx` | `Field`, `Input`, `Textarea`, `Checkbox`, `CheckCircle`, `RadioGroup`, `Switch`, `Select`, `AsyncSelect` (searches through `load`), `SegmentedControl`, `SearchField`, `CodeInput`, `InlineEdit` |
| `consent.tsx` | `CookieConsent` card and `useConsent`, which remembers the answer |
| `date.tsx` | `Calendar` (single or `range`), `DateInput` |
| `feedback.tsx` | `Note`, `Toaster` and `toast`, `Spinner`, `ProgressBar`, `Skeleton`, `Empty`, `Illustration` |
| `tabs.tsx` | `TabBar` (controllable) |
| `pagination.tsx` | `Pager` (`page`, `onPageChange`) |
| `breadcrumbs.tsx` | `Breadcrumbs` |
| `top-nav.tsx` | `TopNav` |
| `file-tree.tsx` | `FileTree` (controllable selection and expansion) |
| `sidebar-nav.tsx` | `SidebarItem` (`linkAs`), `SidebarSection` (a titled, optionally collapsible group) |
| `bottom-nav.tsx` | `BottomNav` (`items`, `current`, `linkAs`) |
| `nav.tsx` | Re-exports the seven above |
| `tooltip.tsx` | `Hint` |
| `action-menu.tsx` | `ActionMenu` (items with `icon`, `onSelect`) |
| `dialog.tsx` | `Dialog` and its parts, `ConfirmDialog` (async `action`, `destructive`) |
| `side-drawer.tsx` | `SideDrawer` |
| `bottom-sheet.tsx` | `BottomSheet` |
| `command.tsx` | `CommandPalette`, `AsyncCommandPalette` (searches through `load`), and their parts |
| `color-picker.tsx` | `ColorPicker` |
| `overlay-base.tsx` | Shared classes and triggers |
| `overlay.tsx` | Re-exports the overlays above |
| `scroll-area.tsx` | `ScrollArea` with edge fades |
| `data.tsx` | `Avatar`, `Chip`, `StatusTag`, `Collapsible`, `StatCard`, `Timeline`, `DetailList`, `ActionItem` |
| `filter-chip.tsx` | `FilterChip`, a filter in use with a remove button |
| `dnd.tsx` | `SortableList`, `Board` on dnd kit (controllable); `SortableItem` (`grip`, `surface`, `padding`) and `DropList` to build others |
| `data-table.tsx` | `DataTable` on TanStack Table (sorting, filters, search, selection and pages, each controllable; `manual` for server data; `onRowClick`, `groupBy`, `reflow`; define columns with `columnHelper`) |
| `chart.tsx` | `Chart` (any Flint chart spec, in the house theme), `ChartCard`, `BarChart`, `LineChart`, `WaterfallChart`, `BumpChart`; `xTitle`, `yTitle`, `labels`, `config` |
| `chart-render.tsx` | The same drawing without React |
| `sparkline.tsx` | `Sparkline`, a small inline trend line |
| `message-bubble.tsx` | `MessageBubble` |
| `typing-indicator.tsx` | `TypingIndicator` |
| `composer.tsx` | `Composer` (multiline, `value`, `busy`, `onStop`, action slots) |
| `chat.tsx` | Re-exports the three above |
| `tool-call.tsx` | `ToolCall` (`icon`, details in `children`) |
| `permission-card.tsx` | `PermissionCard` (`answer`, `onAnswer`, `actions`) |
| `question-card.tsx` | `QuestionCard` (`value`, `onSubmit`, a typed answer) |
| `dropzone.tsx` | `Dropzone` (takes the file input's `value`, `onValueChange`, `accept`) |
| `agent.tsx` | Re-exports the four above |
| `code-block.tsx` | `CodeBlock` on TanStack Highlight (`lang`, `diff`, `lineNumbers`) |
| `markdown.tsx` | `Markdown` in the house type, on TanStack Markdown (`streaming`, `images={false}`) |
| `app-form.tsx` | `useAppForm`, `withForm`: TanStack Form with the house inputs bound |
| `token-input.tsx` | `TokenInput`, text with mentions and files as tokens |
| `trigger-menu.tsx` | `TriggerMenu`, a textarea with suggestions after `@` or `/`; `Suggestions` |
| `accordion.tsx` | `Accordion` (`keepMounted`, controllable), `AccordionGroup`, `AccordionSection` |
| `files.tsx` | `FileCard`, `CardStack` |
| `meetings.tsx` | `TranscriptLine`, `LevelBars` |

The hand-drawn icons are components too, one for each icon, such as `InkBell` and `InkGlobe` from `@/components/icons`. Add them with `bunx --bun shadcn@latest add @a5o/icons`, or one with `@a5o/ink-bell`. The `icons` skill lists them.

[composing.md](composing.md) says how these take data and state, and how to extend them.
