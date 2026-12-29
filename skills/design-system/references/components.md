# Components

All are in `assets/components/ui/`.

| File | Components |
| --- | --- |
| `book.tsx` | `Book` (`default` or `simple`, any house color, `textured`) |
| `button.tsx` | `Button` (variants primary, secondary, ghost, destructive, link, brand; sizes xs, sm, md, lg, icon; `loading`, `disabled`), `buttonClass`, `Kbd` |
| `form.tsx` | `Field`, `Input`, `Textarea`, `Checkbox`, `CheckCircle`, `RadioGroup`, `Switch`, `Select`, `SegmentedControl`, `SearchField`, `CodeInput`, `InlineEdit` |
| `consent.tsx` | `CookieConsent` card and `useConsent`, which remembers the answer |
| `date.tsx` | `Calendar` (single or `range`) |
| `feedback.tsx` | `Note`, `Toaster` and `toast`, `Spinner`, `ProgressBar`, `Skeleton`, `Empty` |
| `nav.tsx` | `TabBar`, `Pager`, `Breadcrumbs`, `TopNav`, `FileTree`, `SidebarItem`, `BottomNav` |
| `overlay.tsx` | `Hint` (tooltip), `ActionMenu`, `ConfirmDialog`, `SideDrawer`, `BottomSheet`, `CommandPalette`, `ColorPicker` |
| `scroll-area.tsx` | `ScrollArea` with edge fades |
| `data.tsx` | `Avatar`, `Chip`, `StatusTag`, `Collapsible`, `StatCard`, `DataTable`, `BarChart`, `LineChart`, `Timeline`, `DetailList`, `ActionItem` |
| `chat.tsx` | `MessageBubble`, `TypingIndicator`, `Composer` |
| `agent.tsx` | `ToolCall`, `CodeBlock`, `PermissionCard`, `QuestionCard`, `Dropzone` |
| `meetings.tsx` | `TranscriptLine`, `LevelBars` |

Some of these carry sample shapes (`DataTable` takes tasks, `BottomNav` has five fixed tabs). Change the props to fit the project rather than copying the sample data.
