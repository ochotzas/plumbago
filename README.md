<div align="center">
  <a href="https://plumbago.ochotzas.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset=".github/assets/logo-dark.svg">
      <img src=".github/assets/logo-light.svg" alt="Plumbago" width="72" height="72">
    </picture>
  </a>
  <h1>Plumbago</h1>
  <p><strong>Calm React components that move like iOS.</strong><br>Copy them in with one command and own the code.</p>
  <p>
    <a href="https://www.npmjs.com/package/plumbago"><img src="https://img.shields.io/npm/v/plumbago?color=2F333C&label=npm" alt="npm version"></a>
    <a href="https://github.com/ochotzas/plumbago/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/ochotzas/plumbago/ci.yml?branch=main&label=checks" alt="Checks"></a>
    <a href="LICENSE"><img src="https://img.shields.io/github/license/ochotzas/plumbago?color=2F333C" alt="License"></a>
  </p>
  <p>
    <a href="https://plumbago.ochotzas.com"><strong>Docs</strong></a> ·
    <a href="https://plumbago.ochotzas.com/components/button">Components</a> ·
    <a href="https://plumbago.ochotzas.com/create">Create a theme</a> ·
    <a href="CHANGELOG.md">Changelog</a>
  </p>
</div>

<br>

<a href="https://plumbago.ochotzas.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/hero-dark.jpg">
    <img src=".github/assets/hero-light.jpg" alt="The Plumbago docs home page: a phone shows a reply sheet you can drag down, next to the heading Sheets you drag.">
  </picture>
</a>

<br>

Sheets you drag, rows you swipe, numbers that roll, popups that grow out of the button you pressed. Plumbago brings the feel of an iOS app to React: one spring for every motion, a soft blur on everything that appears or leaves, and a quiet graphite palette where color only shows up when it means something.

It works like [shadcn/ui](https://ui.shadcn.com): the CLI copies each component's source into your project, and from then on it's your file to change. There's no package to upgrade and nothing to override.

## Quick start

In a React app with Tailwind CSS v4:

```sh
npx plumbago init
npx plumbago add button sheet swipe-row
```

`init` sets up the theme and the `cn` helper. `add` copies the components and anything they need into `components/ui`, rewrites their imports for your project and installs missing packages.

```tsx
import { Button } from "@/components/ui/button"

export function SaveBar() {
  return <Button>Save changes</Button>
}
```

The full guide is in [Installation](https://plumbago.ochotzas.com/installation).

## Why Plumbago

- **It moves like iOS.** Drags hand their speed to the spring, every animation can be grabbed mid-flight, and menus and popovers grow out of the button that opened them and fold back into it.
- **You own the code.** Components land in your repo as plain TSX. Change anything; the CLI won't touch files you've edited unless you ask.
- **Accessible from the start.** Behavior, focus and keyboard support come from [Base UI](https://base-ui.com). Touch targets reach 44px, and reduced motion turns every effect into a simple fade.
- **One theme, light and dark.** Colors, type, corners and motion are CSS variables mapped to Tailwind utilities, so `bg-surface` and `rounded-lg` mean the same thing everywhere.
- **Make it yours in a minute.** Pick an accent, grays, corners, density and fonts on the [Create](https://plumbago.ochotzas.com/create) page and get a short code: `npx plumbago init --preset <code>` for a new project, `npx plumbago apply <code>` for one you already have.
- **Works offline.** The registry ships inside the CLI, so `add` never waits on a server.
- **Made for agents too.** A Claude Code skill (`npx plumbago skill`), an MCP server (`npx plumbago mcp`) and docs as Markdown with [llms.txt](https://plumbago.ochotzas.com/llms.txt) mean Claude Code, Cursor and others add components instead of writing look-alikes. See [AI agents](https://plumbago.ochotzas.com/agents).

## Components

| Component                                                                       | What it is                                                                                                                                                                                                         |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Avatar](https://plumbago.ochotzas.com/components/avatar)                       | Round photo that falls back to initials in ink or in a category tint picked from the name, with an optional status dot and a group that overlaps and counts the rest.                                              |
| [Back button](https://plumbago.ochotzas.com/components/back-button)             | A plain button with a chevron and the title of the previous screen, aligned to the content edge.                                                                                                                   |
| [Banner](https://plumbago.ochotzas.com/components/banner)                       | A tinted message for something that lasts, like being offline or a failed sync, with an optional action and dismiss button.                                                                                        |
| [Button](https://plumbago.ochotzas.com/components/button)                       | Capsule button in primary, secondary and plain, with destructive styles for delete and a solid one for confirm dialogs, a press spring and a loading state.                                                        |
| [Checkbox](https://plumbago.ochotzas.com/components/checkbox)                   | Circular check that fills with ink and pops its check on the spring, alone or in a group with a parent that checks them all.                                                                                       |
| [Chip](https://plumbago.ochotzas.com/components/chip)                           | Filter chip that toggles on in ink, alone or as a single-select row.                                                                                                                                               |
| [Combobox](https://plumbago.ochotzas.com/components/combobox)                   | A text field that filters a list as you type, for picking one option from many or several as removable tags.                                                                                                       |
| [Count badge](https://plumbago.ochotzas.com/components/count-badge)             | A small ink capsule with a number, or a dot, that sits on the corner of a tab or toolbar icon to say something is waiting, and blurs away when it's cleared.                                                       |
| [Date picker](https://plumbago.ochotzas.com/components/date-picker)             | A field that opens a month calendar to pick one date or a range, with presets, a month and year jump and a footer, in a popover on wide screens and a sheet on phones.                                             |
| [Empty state](https://plumbago.ochotzas.com/components/empty)                   | A centered icon, headline, one line and one button for screens with nothing to show yet, or something that went wrong.                                                                                             |
| [Field](https://plumbago.ochotzas.com/components/field)                         | Label, helper text and error message that wire themselves to the input, textarea or control inside.                                                                                                                |
| [Input](https://plumbago.ochotzas.com/components/input)                         | Labeled text field with helper and error text, an optional prefix or suffix, a password field that can show what you typed, and a search field you can clear.                                                      |
| [Island](https://plumbago.ochotzas.com/components/island)                       | The signature surface container, with a label above, a note below and list rows that light up on hover only when they do something.                                                                                |
| [Link](https://plumbago.ochotzas.com/components/link)                           | An inline link inside a sentence, in accent with a soft underline that fills in on hover, and a small arrow when it leaves the app.                                                                                |
| [Menu](https://plumbago.ochotzas.com/components/menu)                           | Floating panel of actions with icons, subtitles, toggles, radio choices and submenus, from a button or a right-click.                                                                                              |
| [Morphing button](https://plumbago.ochotzas.com/components/morph-button)        | A primary button that shrinks into a progress ring while a job runs, then opens up to show the result.                                                                                                             |
| [Page header](https://plumbago.ochotzas.com/components/page-header)             | A big title above a scrolling list that fades into a compact bar with a centered title as the list moves under it.                                                                                                 |
| [Page stack](https://plumbago.ochotzas.com/components/page-stack)               | Pages that slide in and out like an iOS navigation stack, decided from the path, with an edge swipe to go back and a rising swap for list-and-detail panes.                                                        |
| [Popover](https://plumbago.ochotzas.com/components/popover)                     | Floating island for a few fields or a short explanation tied to a control, growing out of the button that opened it and folding back into it.                                                                      |
| [Progress](https://plumbago.ochotzas.com/components/progress)                   | Segmented pill bar for a few steps, one continuous fill for many, and a sweeping capsule when the amount is unknown.                                                                                               |
| [Radio group](https://plumbago.ochotzas.com/components/radio-group)             | One choice from a short list: circles that fill with ink around a dot, or with a check in an island of option rows.                                                                                                |
| [Reorder list](https://plumbago.ochotzas.com/components/reorder-list)           | A list whose rows lift and move into a new order by long-press, grip drag or keyboard, with the same spring as the rest of Graphite.                                                                               |
| [Scroll fade](https://plumbago.ochotzas.com/components/scroll-fade)             | A scrolling area whose content dissolves softly into its edges, shown only where there is more to scroll to.                                                                                                       |
| [Segmented control](https://plumbago.ochotzas.com/components/segmented-control) | Capsule of up to four choices with a liquid indicator that stretches as it slides to the new segment.                                                                                                              |
| [Select](https://plumbago.ochotzas.com/components/select)                       | Field that opens a menu of choices anchored under it, plus a compact pop-up button for view settings next to a title.                                                                                              |
| [Separator](https://plumbago.ochotzas.com/components/separator)                 | Hairline in the line color that splits groups of content, across or down.                                                                                                                                          |
| [Sheet](https://plumbago.ochotzas.com/components/sheet)                         | Bottom sheet on phones that pushes the screen back and can be dragged or flung away, a centered dialog from 640px, an optional photo header the row's thumbnail flies into, and a confirm for destructive actions. |
| [Sidebar](https://plumbago.ochotzas.com/components/sidebar)                     | A vertical list of navigation links on the page background, with groups, icons, counts and a filled current item.                                                                                                  |
| [Skeleton](https://plumbago.ochotzas.com/components/skeleton)                   | Track-colored blocks with a soft pulse that hold the shape of rows while they load.                                                                                                                                |
| [Slider](https://plumbago.ochotzas.com/components/slider)                       | Drag a thumb along a track to pick a number or a range, snapping to steps.                                                                                                                                         |
| [Spinner](https://plumbago.ochotzas.com/components/spinner)                     | A small turning arc that says something is loading and will finish on its own.                                                                                                                                     |
| [Stat](https://plumbago.ochotzas.com/components/stat)                           | A big number with a short label on the same baseline, where each digit rolls to its new value.                                                                                                                     |
| [Stepper](https://plumbago.ochotzas.com/components/stepper)                     | A capsule with minus and plus buttons around a number that rolls when it changes, for quantities and counts.                                                                                                       |
| [Swipe row](https://plumbago.ochotzas.com/components/swipe-row)                 | A list row you swipe left to delete it or run its one action, with the same spring physics as the rest of Graphite.                                                                                                |
| [Switch](https://plumbago.ochotzas.com/components/switch)                       | iOS-sized toggle in ink whose thumb slides on the spring.                                                                                                                                                          |
| [Tab bar](https://plumbago.ochotzas.com/components/tab-bar)                     | Bottom navigation for the main areas of an app, with a sliding indicator and content that blurs between tabs.                                                                                                      |
| [Table](https://plumbago.ochotzas.com/components/table)                         | Rows and columns on an island, with line dividers, right-aligned tabular numbers and a sideways scroll with edge fade on narrow screens.                                                                           |
| [Tag](https://plumbago.ochotzas.com/components/tag)                             | Tinted capsule label for category and status, with a removable variant.                                                                                                                                            |
| [Textarea](https://plumbago.ochotzas.com/components/textarea)                   | Multi-line text field that grows with what people type, with the same label, helper and error text as Input.                                                                                                       |
| [Time picker](https://plumbago.ochotzas.com/components/time-picker)             | A select-style field that opens two snapping wheels for hours and minutes, with an AM/PM wheel in 12-hour locales.                                                                                                 |
| [Toast](https://plumbago.ochotzas.com/components/toast)                         | Ink capsule that rises from the bottom, says what happened in a word or two and offers Undo when it can.                                                                                                           |
| [Tooltip](https://plumbago.ochotzas.com/components/tooltip)                     | Small ink label that names an icon-only button or finishes truncated text, after a short hover or right away on keyboard focus.                                                                                    |
| [Zoom open](https://plumbago.ochotzas.com/components/zoom-open)                 | A card that grows into its own screen the way iOS does it, with an edge swipe to shrink it back.                                                                                                                   |

Browse them all, with live examples and the full API, at [plumbago.ochotzas.com](https://plumbago.ochotzas.com).

## How it works

```
registry/         the components, helpers and theme: the source of truth
packages/cli/     the plumbago command, with the registry bundled in
apps/docs/        the docs site, which also serves the registry as JSON
```

Each component wraps [Base UI](https://base-ui.com) parts for behavior and styles them with [Tailwind CSS v4](https://tailwindcss.com) utilities that point at the theme's `--pb-*` variables. The look and motion follow Graphite, a small design system: graphite surfaces, ink for emphasis, Figtree set big and tight, and one spring for everything.

## Contributing

Ideas, bugs and new components are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) explains how to run the project, how a component is built and how changes land. Questions go to [Discussions](https://github.com/ochotzas/plumbago/discussions).

## License

[Apache 2.0](LICENSE). Plumbago is the old name for graphite, the stuff inside pencils.
