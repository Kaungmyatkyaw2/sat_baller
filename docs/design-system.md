# Pecs Saturday Baller — Product & Design System

## 1. Product purpose

Pecs Saturday Baller is a responsive web application for managing and following a Saturday football group. It combines a public-facing match and squad experience with an interactive admin workspace for maintaining players, internal Bean Vests vs No Vests fixtures, lineups, scores, goals, and minutes.

The product should feel like a modern team sheet or stadium scoreboard rather than a generic SaaS dashboard: bold, athletic, data-led, compact, and highly legible in both light and dark modes.

### Primary navigation

- Landing / Overview
- Matches
- Squad & Stats
- Admin Panel
- Light / Dark theme toggle

## 2. Core product flows

### Landing / Overview

The landing page introduces the club and gives the fastest possible view of the current season.

- Club and league hero branding
- Latest or next match spotlight containing:
  - team names
  - date and kickoff time
  - venue
  - status: Upcoming, Live, or Final
  - score when available
- Primary actions for match results and the Admin Panel
- Season summary:
  - matches played
  - goals scored
  - top scorer
  - most minutes played
- Recent and upcoming match previews
- Goalscorer summaries and links to squad sheets

### Matches

The matches view supports All, Completed, and Upcoming filters. Each result shows the date, sides or opponent, scoreline, and a text status badge.

The match detail view presents both sides together and includes:

- Side 1 and Side 2 labels
- Assigned players for each side
- Goals per player
- Goal minute markers where available
- Minutes played per player
- Final or live match totals
- Link or adjacent access to the squad leaderboard

### Squad & Stats

The leaderboard is the main season-level player view. It contains:

- rank
- player name
- position
- appearances
- goals
- total minutes
- a restrained crimson `Top` marker for the leading player

Stats recalculate automatically from match lineup data. Scores, minutes, ranks, dates, and jersey numbers use tabular numerals.

### Admin Panel

The admin area is an interactive management workspace with realistic sample data available on first load.

#### Create player

- Name
- Position
- Jersey number
- Default or starting minutes
- Notes

#### Create and edit match

- Date
- Side or opponent labels
- Venue
- Kickoff time
- Match status
- Final scoreline

#### Assign lineup and match stats

For every rostered player, an administrator can:

- mark the player Out, Side 1, or Side 2
- set goals scored
- enter goal minutes when goals are greater than zero
- set minutes played from 0 through 90+
- update existing values

Changes automatically recalculate match totals and aggregate player statistics.

## 3. Design principles

| # | Principle | Application |
|---|---|---|
| 1 | Athletic editorial | Condensed uppercase display type shouts; a geometric sans-serif handles reading. Their contrast defines the identity. |
| 2 | Hairline structure, no elevation | Cards, tables, panels, and dividers use 1px borders. Avoid floating layers and drop shadows. |
| 3 | Data first | Numbers are primary content. Use large values, small labels, right-aligned table figures, and tabular numerals. |
| 4 | Restrained accent | Crimson signals actions and meaningful states; it never becomes a large decorative surface. Keep it to roughly 10% or less of a screen. |
| 5 | Two worlds, one token set | Light and dark themes share structure, spacing, and semantic tokens. Only token values change. |
| 6 | Hierarchy through type | Establish hierarchy with weight, scale, and case. Reserve color for meaning. |
| 7 | Sharp geometry | Use 4px radii, crisp borders, and hard grid lines. Only the theme toggle is fully rounded. |
| 8 | Density with air | Keep rows and control clusters compact inside generously separated sections. |
| 9 | Quiet motion | Use short color transitions, a single live-state pulse, and minimal directional movement. |

## 4. Typography

### Font roles

| Role | Family | Weights | Usage |
|---|---|---|---|
| Display / heading | Oswald | 400, 500, 600, 700 | Club name, page and section headings, team names, scorelines, stat callouts, wordmark |
| Body | Inter | 400, 500, 600, 700 | Body copy, tables, forms, notes, labels, metadata |

Load both families with `display=swap`. Map them through role tokens such as `--font-display`, `--font-heading`, and `--font-body` rather than embedding family names throughout components.

### Type rules

- Display type is uppercase, slightly negatively tracked, and tightly led.
- Paragraph and long-form body text remains sentence case.
- Micro-labels use `11px`, weight `600`, uppercase, and approximately `0.18em` tracking.
- Apply tabular numeral features to every score, minute, statistic, rank, date, and jersey number.
- Values appear beneath their labels: small label above, large value below.

### Scale

| Use | Size | Treatment |
|---|---|---|
| Hero headline | `clamp(2.75rem, 9vw, 6.5rem)` | Oswald 700, uppercase, `0.82` line-height |
| Page title | `2.25rem` to `3rem` | Oswald 700, uppercase |
| Section title | `1.5rem` to `2.25rem` | Oswald 700, uppercase |
| Match scoreline | `2.25rem` to `3.75rem` | Oswald 700, tabular |
| Stat callout | `2.25rem` to `3rem` | Oswald 700, tabular |
| Team / player name | `1.125rem` to `1.5rem` | Oswald 600, uppercase |
| Body / table cell | `0.875rem` | Inter 400–500 |
| Note / metadata | `0.6875rem` to `0.75rem` | Inter 400 |
| Micro-label | `0.6875rem` | Inter 600, uppercase, tracked |

## 5. Color system

Store theme colors as HSL channel triples in global CSS and expose them through semantic utilities. Components must use semantic names such as `background`, `card`, `foreground`, `muted-foreground`, `border`, and `primary`. Do not hardcode hex values in JSX.

### Light mode — cool paper

| Token | HSL | Hex | Purpose |
|---|---|---|---|
| `background` | `210 40% 98%` | `#F8FAFC` | Page canvas |
| `card` | `0 0% 100%` | `#FFFFFF` | Cards, panels, drawers |
| `secondary`, `muted`, `accent` | `210 40% 96.1%` | `#F1F5F9` | Chips, steppers, hover fills |
| `border`, `input` | `214.3 32% 91.4%` | `#E2E8F0` | Hairlines and input strokes |
| `foreground` | `222.2 47.4% 11.2%` | `#0F172A` | Primary text |
| `muted-foreground` | `215.4 16.3% 46.9%` | `#64748B` | Labels and secondary text |
| `primary` | `0 72.2% 50.6%` | `#DC2626` | Actions and meaningful emphasis |
| `primary-foreground` | `0 0% 100%` | `#FFFFFF` | Text on crimson |
| `ring` | `0 72.2% 50.6%` | `#DC2626` | Focus rings |

### Dark mode — pitch charcoal

Dark mode is the default visual direction.

| Token | HSL | Hex | Purpose |
|---|---|---|---|
| `background` | `240 10% 3.9%` | `#09090B` | Page canvas |
| `card` | `220 15% 7.8%` | `#111317` | Cards, panels, drawers, inputs |
| `secondary`, `muted`, `accent` | `240 3.7% 15.9%` | `#27272A` | Chips, steppers, hover fills |
| `border`, `input` | `240 3.7% 15.9%` | `#27272A` | Hairlines and input strokes |
| `foreground` | `0 0% 98%` | `#FAFAFA` | Primary text |
| `muted-foreground` | `240 4.9% 64.9%` | `#A1A1AA` | Labels and secondary text |
| `primary` | `0 84.3% 60.2%` | `#EF4444` | Actions and meaningful emphasis |
| `primary-foreground` | `0 0% 100%` | `#FFFFFF` | Text on crimson |
| `destructive` | `0 84.3% 60.2%` | `#EF4444` | Delete actions |
| `ring` | `0 84.3% 60.2%` | `#EF4444` | Focus rings |

### Chart series

Charts begin with crimson and step down into neutrals.

| Token | Dark | Light |
|---|---|---|
| `chart-1` | `0 84% 60%` | `0 72% 51%` |
| `chart-2` | `0 0% 98%` | `222 47% 11%` |
| `chart-3` | `240 5% 65%` | `215 16% 47%` |
| `chart-4` | `43 74% 66%` | `43 74% 66%` |
| `chart-5` | `27 87% 67%` | `27 87% 67%` |

### Crimson usage

Crimson is allowed for:

- the primary action
- active navigation or filter state
- live indicator
- leader badge and subtle leader-row tint
- goal chips
- focus rings
- destructive icons
- a restrained admin tile border

Avoid crimson body copy, large fills, gradients, or more than two crimson signals inside one card.

## 6. Surfaces and geometry

- All cards and panels use a 1px semantic border.
- Inner dividers may use a reduced border opacity.
- Cards, buttons, panels, and inputs use a 4px radius.
- Chips and badges use a 2–3px radius.
- The theme toggle is the only fully rounded component.
- Do not use decorative shadows, glows, or gradients.
- The hero may use a subtle 64px hairline pitch grid and an oversized `PS` watermark at approximately 4% foreground opacity.

## 7. Layout and spacing

- Main container: maximum width 1280px.
- Horizontal padding: 16px on mobile, 24px on desktop.
- Section padding: 40px on mobile, 56px on desktop.
- Hero top padding: 48px on mobile, 64px on desktop.
- Dense card padding: 16px.
- Standard match card padding: 20px.
- Spotlight and call-to-action tile padding: 24px.
- Control gap: 8px.
- Compact card-grid gap: 12px.
- Standard card-grid gap: 16px.
- All primary controls and navigation targets have a minimum 44px touch target.

### Responsive behavior

- Mobile layouts collapse to one column.
- Mobile navigation becomes a sticky bottom tab bar, including safe-area spacing.
- The mobile hero fills the usable viewport below the header.
- The summary strip becomes a horizontally swipeable snap carousel.
- Tables preserve numerical alignment; lower-priority columns may collapse into row details rather than becoming illegibly narrow.
- Admin drawers open from the bottom on mobile and as dialogs or side panels on larger screens.

## 8. Component anatomy

### Match spotlight

1. Status badge and date row separated by a hairline.
2. Three-column team area: Side 1, score, Side 2.
3. Monogram squares for teams or sides.
4. Score in large display numerals.
5. Venue and squad-sheet link row.

### Season stat strip

Four cells separated by hairlines. Each cell contains a micro-label, a display value, an optional name, and a muted note.

### Roster row

Jersey number, stacked player name and position, goal-minute chips, and right-aligned minutes. Rows use hairline separators; the last row has no bottom border.

### Leaderboard

Columns are rank, player, position, appearances, goals, and minutes. Numerical columns align right. The leading row has a subtle primary tint and a small `Top` badge.

### Admin lineup row

Each row contains:

- jersey badge
- player name and position
- `Out / 1 / 2` segmented control
- goal stepper
- minutes input
- conditional goal-minute inputs when goals are greater than zero

Segmented buttons expose their selected state with `aria-pressed`.

### Buttons

- Primary: crimson fill, white uppercase tracked label, minimum 44px height.
- Secondary: card surface, hairline border, stronger primary-colored border on hover.
- Ghost: icon or low-emphasis row action.
- Destructive: restrained crimson icon and explicit accessible label.

## 9. Motion

| Element | Behavior |
|---|---|
| Hover and state changes | 150–200ms color transition |
| Live indicator | Crimson pulsing dot; the only looping animation |
| Link arrow | 150ms horizontal movement of approximately 2px |
| Drawer / dialog | Short bottom-slide on mobile; fade and small zoom on desktop |

Respect `prefers-reduced-motion` and remove nonessential movement when requested by the operating system.

## 10. Theme implementation

1. Define light values in `:root` and dark values in `.dark`.
2. Map HSL channel tokens to semantic styling utilities so opacity modifiers continue to work.
3. Toggle the `.dark` class on the root document element.
4. Persist the selected theme in `localStorage`.
5. Apply the saved or system theme with an inline head script before first paint to avoid a theme flash.
6. Keep layout and component markup identical between themes.
7. Add any genuinely new color to both token sets before using it.

## 11. Accessibility

- Maintain WCAG AA contrast for body, muted, and accent text in both themes.
- Use the crimson ring token for visible keyboard focus.
- Every icon-only control has an `aria-label`.
- Form fields use real labels; placeholders are supplementary only.
- Status never relies on color alone. Always show text such as `Final`, `Live`, or `Upcoming`.
- Segmented controls expose selection through `aria-pressed`.
- Keep interactive targets at least 44px.
- Ensure bottom navigation and drawers account for device safe areas.
- Maintain logical heading order and keyboard-operable dialogs.

## 12. Content and sample data

The initial experience should feel complete before an administrator adds data. Seed the interface with realistic weekend league examples:

- a varied roster of names, positions, and jersey numbers
- completed, live-capable, and upcoming fixtures
- home/away or Red/White side labels
- realistic scorelines, goal minutes, appearances, and minutes played
- at least one player with no appearances and one clear season leader

Sample data must exercise every major control and visual state without obscuring that it is editable demo content.

## 13. Do and do not

| Do | Do not |
|---|---|
| Use uppercase, tight display type for names and numbers | Use uppercase for paragraphs |
| Use tabular numerals on every figure | Allow score or table columns to wobble |
| Separate information with 1px hairlines | Add shadows, glows, or gradients |
| Use one clear crimson action per view | Fill large surfaces with crimson |
| Put a small label above a large value | Present unexplained values |
| Use sharp 4px radii | Use pill-shaped cards or large rounded corners |
| Use semantic color tokens | Hardcode theme colors in components |
| Communicate status with color and text | Depend on color alone |

## 14. Definition of done

The design is implemented successfully when:

- Landing, Matches, Squad & Stats, and Admin routes are responsive and connected.
- Both themes use the same semantic token system and render without a first-paint flash.
- Match, lineup, player, goal, and minute editing flows work with seeded data.
- Match totals and aggregate player statistics update automatically.
- All numeric data uses tabular figures and aligns consistently.
- Cards and tables use hairline structure without decorative elevation.
- Crimson remains a restrained signal.
- Keyboard navigation, focus states, form labels, status text, and touch targets meet the accessibility rules above.
