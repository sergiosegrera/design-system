# Composing and extending

How every component in `components/ui` is built, so an app can adopt it without forking it. Follow the same shape in new ones.

- **The app owns the data.** Items, options and answers come in as props. A component has no sample content of its own.
- **State can be controlled.** Each piece of state is a trio, such as `value`, `defaultValue` and `onValueChange`, or `open`, `defaultOpen` and `onOpenChange`, or `page`, `defaultPage` and `onPageChange`. Use `useControllable` from `lib/use-controllable`.
- **Text slots take any node.** Titles, labels and details are `React.ReactNode`. Where a string was also the key, there is a separate `value`.
- **Triggers can be any element.** A string becomes a house button. An element is used as the trigger itself, so it must pass its props on.
- **Links go through the app's router.** `linkAs` takes a component such as `Link` from `next/link`.
- **Events are reported, not swallowed.** An action is a callback. A callback that returns a Promise keeps the control pending until it settles.
- **Parts are exported.** A prop-based component covers the common case, and its parts cover the rest, so a new arrangement needs no copy of the source.
- **Roots pass through.** The outermost element takes `className` for layout, and the other props and `ref` of what it renders. In a text box such as `Composer`, those go to the field.
- **Change looks with a variant, not a class.** `cn` only joins class names, so a class passed in does not reliably override one already there. Add a variant or a prop.
- **One file for one component.** It installs on its own. `overlay`, `nav` and `agent` only re-export, so older imports keep working.
