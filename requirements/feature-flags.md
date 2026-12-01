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

4. The server keeps the values in one Firestore document, `settings/featureFlags`, a field per flag that was set.
   The server reads the document on every request, so every instance answers the latest values. (#90)
5. Anyone reads the values of every flag with `GET /api/flags`. The clients poll it while their tab is visible, so a
   change reaches them without a reload. (#91)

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
- A stored document that fails the schema (edited by hand in the console) fails the read: the server answers an
  error, not the defaults.

## Decisions

- The registry is the one source of the flags: the schema and the types follow it, so a flag cannot be added in
  one place and forgotten in another. (#89)
- A missing flag takes its default, so a new flag works before anyone sets it, and an unknown one is dropped, so a
  removed flag left in the stored values breaks nothing. (#89)
- A blank text is none: the banner has one «off» form, `null`, not also `""`. (#89)
- The document is read on every request, not kept in memory by a listener: the site has a user or two with short
  sessions, and only a visible tab polls, so a read per poll stays far inside the free tier of Firestore (50 000
  reads a day), and the code has no memory to keep in step across instances. A listener is the way back if the
  reads ever near the limit. (#90)
- A document that fails the schema fails the read, not answers the defaults: a hand edit with a typo must not open
  the sign-up or drop the banner on its own. (#90)
- The clients poll `GET /api/flags`, not a server-sent event stream: Firebase Hosting buffers a streamed answer and
  cuts it at 60 s (#88), and a stream straight from the function would need CORS and keep an instance billed while a
  tab is open. On a test stand of a few users the fastest reaction matters more than the load. (#91)
- The answer sets no cache header of its own: no route of the API is cached, and this one is no exception. Caching,
  if it ever comes, is a task of its own that goes over every route. (#91)
