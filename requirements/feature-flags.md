# Feature flags

## Purpose

The owner changes what the app does — a design, an open or closed sign-up, a notice to everyone — without a new
release. A flag is a named setting with a default that both the client and the server read.

## Behaviour

1. Every flag of the app is listed in one registry, in the shared package: its name, its kind, its default and what
   it changes. Adding a flag is one line there; the schema of the values and their types come from that list,
   not written by hand. (#89)
2. A flag is of one of three kinds:
   - **choice** — one of a fixed list of values;
   - **toggle** — on or off;
   - **text** — a text or none.
3. The flags of the app:

   | Flag | Kind | Default | What it changes |
   |---|---|---|---|
   | `showCard` | choice: `poster`, `backdrop` | `poster` | Design of the show cards |
   | `signUp` | toggle | on | New accounts can be created |
   | `announcement` | text | none | Banner shown to everyone |

## States

| State | What the flags hold |
|---|---|
| A flag never set | Its default |
| A flag set | The value set |

## Edge cases

- A flag missing from the stored values reads as its default.
- A stored value under a name the registry does not list is dropped.
- A value of the wrong kind (`showCard: "grid"`, `signUp: "yes"`) is refused.
- A text is trimmed; a blank text reads as none, so «no banner» has one form.

## Decisions

- The registry is the one source of the flags: the schema and the types follow it, so a flag cannot be added in
  one place and forgotten in another. (#89)
- A missing flag takes its default, so a new flag works before anyone sets it, and an unknown one is dropped, so a
  removed flag left in the stored values breaks nothing. (#89)
- A blank text is none: the banner has one «off» form, `null`, not also `""`. (#89)
