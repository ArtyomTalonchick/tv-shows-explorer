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
6. Whoever holds the admin token changes a flag through the API, with the token in the `X-Admin-Token` header
   (#92):
   - `PUT /api/flags/:name` with `{ value }` sets the value of one flag;
   - `DELETE /api/flags/:name` puts it back to its default;
   - `GET /api/admin/token` answers whether a token is valid, so a page opened by a link can tell before it writes.

   A write and the token check answer `204` with no body; the next `GET /api/flags` reads the change.
7. Whoever holds the admin token also changes a flag by opening a link, `GET /api/flags/:name/set?value=…&token=…`:
   with a `value` it sets the flag, with none it puts the flag back to its default. The token travels in the query,
   since an address bar sends no headers. The answer is the values of every flag after the change, for the one who
   opened the link to see. (#93)
8. The client reads a flag with `useFeatureFlag(name)` of `lib/featureFlags`, kept up to date with no reload
   (#95):
   - the app asks for the flags once on its start (`loadFeatureFlags`), so a page knows them before its first
     action (#96);
   - the first component that reads a flag starts polling `GET /api/flags`, the last one to go stops it;
   - a poll every 3 s, only while the tab is visible (`document.visibilityState`, not the focus: two windows side by
     side both poll); a hidden tab makes no request, and a tab shown again asks at once;
   - the request goes without the access token: the flags are public;
   - every answer is kept in the browser (`localStorage`), and until the first answer the values kept from the last
     visit are read, or the defaults of the registry when none are kept: a flag set away from its default shows
     from the first render, with no flash of the default (#113);
   - a component re-renders only when the flag it reads changes.

   `getFeatureFlag(name)` reads a flag once, outside a render; `loadFeatureFlags()` resolves when the first answer
   is read, or has failed and left the values it started from, even when values were kept.

## Banner

1. While `announcement` has a text, a banner with it lies across the top of every page, above its header, for
   everyone, a guest too. (#98)
2. It adds no scroll: a page that fills the screen (the start, the sign-in and sign-up pages) fills what the banner
   leaves. A longer page scrolls the banner away with it; the search bar of the results stays on top as before.
3. It has no close button: the flag takes it down. With no text there is no banner.
4. The text is shown as text, never as markup, and a long one wraps.
5. Setting, changing and clearing the text reach open pages within a poll (~3 s), with no reload.

## Admin page

1. The owner changes the flags on `/admin/flags#token=…`, a link with the admin token. The token is in the hash, so
   it is not sent to the server with the page and does not land in its logs. (#99)
2. The page checks the token first (`GET /api/admin/token`) and reads the flags at the same time; skeletons of the
   rows show meanwhile.
   - A token the server refuses, or none: «Open this page by the admin link».
   - A check that fails: «Couldn’t check the link», with Retry.
3. Every flag of the registry is a row: its name and kind, what it changes, its default, a «Default» or «Changed»
   badge, and the control of its kind:
   - **choice** — a segmented control of its values;
   - **toggle** — a switch with On / Off;
   - **text** — a field with Clear, and Save, on while the field differs from the saved text; Enter saves too.
4. The rows show the live values: the page polls the flags as every client does (#95), so a change made elsewhere
   shows within ~3 s.
5. A change is saved at once (`PUT /api/flags/:name`), and the control shows the new value before the server
   answers, with a spinner in the control itself. The flags are read again right after the write.
6. «Reset to default» puts the flag back to its default (`DELETE /api/flags/:name`). It is off while the value is
   the default. The control shows the default at once, and the spinner is on Reset, not on the control.
7. While a value of a flag is written, its control and Reset take no presses; the one that was pressed spins, the
   others are off. Other flags can be changed meanwhile.
8. A failed save or reset shows a toast: «Couldn’t save / reset **<what the flag changes>**. Check your connection
   and try again.», with Retry that sends the same change again. The control shows the saved value again; a text
   field keeps what was typed.

## States

| State | What the flags hold |
|---|---|
| A flag never set | Its default |
| A flag set | The value set |

## Edge cases

- A failed poll keeps the last values and waits for the next one; it shows no error.
- `getFeatureFlag` starts no polling: with no component reading the flags it gives the last values known, or the
  values kept from the last visit before any answer.
- Kept values that the schema refuses as a whole (a flag of the registry changed its kind), a kept text that is not
  JSON, or a browser that denies the storage: the client starts from the defaults. A storage that denies the write
  keeps nothing, and the flags work as before. (#113)
- A flag missing from the stored values reads as its default.
- A stored value under a name the registry does not list is dropped.
- A value of the wrong kind (`showCard: "grid"`, `signUp: "yes"`) is refused.
- A text is trimmed; a blank text reads as none, so «no banner» has one form.
- A stored document that fails the schema (edited by hand in the console) fails the read: the server answers an
  error, not the defaults.
- A write with a name the registry does not list, or a value of the wrong kind, is `400`, and the answer says what
  is allowed: the names of the flags, or the values of that flag.
- A `PUT` with no `value` is `400`, not a reset: a reset is `DELETE`.
- A write or a token check with a missing or wrong token is `403`, and nothing is written.
- With no `ADMIN_TOKEN` on the server, every write and every token check is `403`: the writes are closed.
- Resetting a flag that was never set changes nothing and is not an error.
- In a link, the value is read first as a text by the schema of the flag, then as JSON: `?value=backdrop` stays a
  text, `?value=false` becomes `false`. A text flag takes the text as it is, so `announcement` with `?value=false`
  shows «false»; a link with no `value` removes the banner.
- A link with a missing or wrong `token` is `403`, and the link does not read the token from `X-Admin-Token`; the
  other writes do not read it from the query.
- On the admin page, a change of the token in the hash alone checks the new token, with no reload.
- On the admin page, a text flag with no text reads «Default: none», and its empty field shows «None».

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
- The token is the access to the writes while there are no admin accounts: one secret, `ADMIN_TOKEN`, a Firebase
  secret in production and `server/.env` locally, as `JWT_SECRET`. Its check, `requireAdminToken`, is the one place
  a real role takes later. (#92) It is the admin token, not the flags token, since it opens the whole admin area,
  the analytics too: one token, one link per page. Its check is `GET /api/admin/token`, of the admin area, not of the
  flags. (#120)
- The token travels in `X-Admin-Token`, not `Authorization`: `Authorization: Bearer` carries the user's session, and
  the two must not be taken for each other. (#92)
- The token is compared in constant time, as SHA-256 hashes of one length, so neither the time of the answer nor
  the length of the token tells how much of it matched. (#92)
- With no `ADMIN_TOKEN` set the writes answer `403`, not `500` as a missing `JWT_SECRET` does: a server without the
  token is a server whose flags no one may change, not a broken one. (#92)
- Each closed route names `requireAdminToken` in its own line of the route table, not a `.use` over the table: the
  reading stays open, and a route is closed only where it says so, not by whether its path matches a pattern written
  elsewhere. (#92)
- A write answers `204`, not the flags: the admin page reads them by its poll, and an answer per write would be a
  second read of the store. (#92)
- A flag can also be changed by a link, a `GET` that writes, though a `GET` should change nothing: the owner changes
  a flag from the address bar, with no tool and no page. It is an alias of `PUT` and `DELETE`, with no logic of its
  own beyond reading the value from a text. The token in the URL stays in the browser history and in the logs of the
  requests: the price of a link, for the token of a test stand. (#93)
- The link answers `Cache-Control: no-store`, the one route with a cache header of its own: not as caching, but so
  that no cache answers in place of the write and every opening of the link reaches the server. (#93)
- A route takes the token from one place, which its line of the route table names (`requireAdminToken("query")`):
  the link only from the query, the other writes only from `X-Admin-Token`. (#93)
- The polling is a lib module of its own, `lib/polling`, which knows nothing of the flags; `lib/featureFlags` only
  feeds it the request and the defaults. (#95)
- A poll is not cancelled, and the next one does not wait for the answer of the last: a poll every 3 s, simply. An
  answer slower than 3 s can come after a newer one and show an older value until the next poll; a request sent
  before the tab was hidden still lands. Both are rare and put right by the next poll. (#95)
- The admin page shows a change at once, before the server answers, and reads the flags right after a write: the
  control does not jump back to the old value until the next poll. A failed read after the write shows the old
  values until the next poll. (#99)
- One write per flag at a time: while a value of a flag is written, its controls take no presses, and a second
  change is refused by the code too. (#99)
- A loader shows on what was pressed: a reset spins Reset, not the control whose value it changes; a spinner keeps
  the width of what it replaces, so the row does not move. (#99)
- A failed text save keeps the typed text, to be saved again, rather than going back to the saved value. If Retry
  of the toast then saves it, the field keeps that text as its own until it is edited, so it does not follow a
  change made in another tab meanwhile: a rare case, accepted. (#99)
- The link chooses between a reset and a set in its handler, `getFlagsByNameSet`, not in a task: the choice is made
  by the request (a `value` given or not), not by the app's data, and it is the routing of one URL to the two writes
  `PUT` and `DELETE` already have. (#110)
- What must not act on the defaults waits for the first answer of the flags: a search asks for a page as long as the
  cards of `showCard` fill, so it waits for `loadFeatureFlags()`, asked on the start of the app, rather than asking
  for a page of the default cards and then again. Only the first search waits; after it the answer is known. A
  failed first answer lets it go on with the defaults; a request that hangs holds it, as a hanging search would
  anyway. (#96)
- The client starts from the values kept from the last visit, not the defaults: a flag away from its default no
  longer flashes on start (the banner coming late, «Sign up» showing and going). A kept value that changed while the
  tab was closed shows until the first answer puts it right: rarer than a default that differs from the server, and
  accepted. Values the schema refuses drop every kept flag, not only the broken one: the simplest code, and the first
  answer restores them. Only the UI reads the kept values: the server still closes the sign-up itself (#94), and the
  first search still waits for the first answer. (#113)
- The banner lies above the pages, outside the route that animates a change of the page, and has a view transition
  name of its own, as the logo has: while the page under it changes — a change of the page, the start and the
  results swapping — it stays in place rather than moving with the old and the new page. (#98)
- The banner and the page share the viewport: the page takes the height the banner leaves, rather than a full
  viewport of its own below it, as the mockup has it. A start page that scrolls only by the banner's height looks
  broken. (#98)
