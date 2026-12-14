# Activity

## Purpose

The owner sees what the users do in the app: every significant action of a user, signed in or not, is reported to
the server, and the owner reads the history of each user on a page of the admin area. The code, the API and the
database name the subject `activity`; the owner sees it as «Analytics», the page at `/admin/analytics`. (#132)

## Behaviour

1. Every event of the app is listed in one registry, in the shared package (`shared/src/activity/`): its name and
   the schema of its payload. Adding an event is one line there; the schema of an event, of a batch, and their
   types come from that list, not written by hand. The client builds events by it, the server checks them by it,
   the analytics page reads them by it. (#118)
2. Every event has the same envelope (#118, #130, #139):

   | Field | What it holds |
   |---|---|
   | `name` | The name of the event in the registry |
   | `payload` | What the event tells, by the schema of its name |
   | `at` | When it happened, in ms since the epoch |
   | `sessionId` | The session of the tab, a UUID |
   | `userId` | The user's id, a UUID; for a guest, the id their browser keeps, a UUID too |
   | `guest` | Whether the event is a guest's: `true` before the sign-in, `false` after it |

3. A client sends events in batches, `{ events }`, of 1 to `MAX_ACTIVITY_BATCH` (100) events, to
   `POST /api/activity/events`. The endpoint needs no token and no session; it answers 204 with no body. (#118,
   #119, #121)
4. The events of the app:

   | Event | Payload | When |
   |---|---|---|
   | `sessionStarted` | `device`: `desktop` or `phone`; `installed`: whether the app runs installed | A tab opened the app |
   | `contextChanged` | `path`: the address of the page, from `/`; `flags`: the flags whose value changed, each with its value; each only when it changed | The page or a flag changed; the first one of a load of the tab holds the whole context (#139) |
   | `clicked` | `target`: the control, by the list of targets; `data`, when the control tells more: its fields, each a string | A control of the list was clicked |
   | `showsShown` | `query`; `genre`: the genre chosen, `null` for all; `page`; `found`: the number of the shows of that genre found for the query, 0 when nothing was found | The results of a search are on screen (#135) |
   | `cameBack` | `away`: how long the tab was hidden, in ms | The tab was hidden for more than a minute and is shown again (#138) |
   | `errorShown` | `error`: `showsNotLoaded` (the error with Retry), `genreNotChanged`, `pageNotLoaded`, `favoriteNotAdded`, `favoriteNotRemoved` or `favoritesNotLoaded` (a toast), `wrongCredentials`, `emailTaken`, `signInFailed` or `signUpFailed` (a form); `reason`: `connection`, `tvmaze` or `server`, when the app tells why | An error is on screen (#135, #136, #137, #138) |

   `sessionStarted` names the device by its screen: a touch screen (`pointer: coarse`) is a `phone`, a tablet's too;
   the app runs installed when it is shown standalone (`display-mode: standalone`, or `navigator.standalone` on iOS).
   (#121)

   The reason of an error is told by the failed request: `tvmaze` when the server answers 502 (TVmaze did not answer
   it), `server` for another status or an answer the client cannot read, and `connection` when the request got no
   answer. (#122) Only `showsNotLoaded` carries it; a toast tells no reason. `showsShown`, and `errorShown` of
   `showsNotLoaded`, are sent once for each answer shown: an answer that a later request took the place of reports
   nothing. (#135)

5. The client tracks (#121):

   - an event with the envelope of its moment: the time, the session of the tab and the signed-in user. The time of
     an event is later than the one of the tab's event before it, by 1 ms when the clock has not moved since, so the
     events of a tab read back in the order they were tracked (#139);
   - `contextChanged`, the context of the events — the page and the value of every flag — when the page opens and on
     every change of the address or of a flag: the whole context first, after a load of the tab, then only the path
     when it changed and only the flags whose value changed; nothing when nothing changed. Not on the pages of the
     admin area (`/admin…`), which are the owner's (#139);
   - a guest by an id of their own, a UUID kept in the browser (`localStorage`, under `activityGuest`) across tabs
     and visits; it stays when the guest signs in and out, so the same browser is the same guest (#130);
   - `sessionStarted` once per session of the tab, before its first event; a tab that tracks nothing — one that only
     shows the admin area — starts no session. The session is kept in the tab (`sessionStorage`): a reload keeps
     it, closing the tab ends it;
   - `clicked` for a press of a marked control, by mouse, touch or keyboard (#134). A control is
     marked by its View, as any attribute of its markup (#141): `data-activity` names the target, a free name, and a
     `data-activity-*` attribute, written by hand in kebab-case, tells more of the click (`data-activity-show-id`,
     read back as `showId`). The values are literals, or ready values of the props or of the Presenter. No list of
     the targets is kept: they are found by a search for `data-activity=` and `trackEvent("clicked"`.
     One listener of the whole page reads the closest marked element around the clicked one, and only its tracking
     attributes, never its text or its value. A control that cannot be marked reports its click from its handler,
     `trackEvent("clicked", …)`: the field of the start screen, gone before the browser's click comes, and a page
     button, a part of the ui-kit's pagination (#135);
   - `showsShown` and `errorShown` from the code that shows them: the task that loads the shows, once its answer or
     its failure is on screen, and the handler that shows a toast (#135): of a genre or a page, or of a bookmark
     whose change failed (#136), or of the favourites that did not load on start (#138); and the sign-in and the
     sign-up forms, once their error is on screen: the alert of wrong credentials or of no answer, a taken email under
     its field (#137). The toasts of the admin area report nothing: its pages are the owner's (#138);
   - `cameBack` when the tab, hidden for more than a minute, is shown again, with the time it was hidden; a shorter
     look away reports nothing (#138).

   The events wait in a queue and go every 5 s, a batch at a time, and the whole queue at once when the tab is
   hidden, as it may be closing. A batch that fails goes back to the front of the queue and is sent again; the
   queue keeps at most 500 events, dropping the oldest. Tracking never throws and never waits: it only puts the
   event into the queue.
6. The server keeps, in Firestore (#119):

   - `activityEvents` — a document per event: the event as it came, and `expiresAt`, 30 days after the server
     received it. A TTL policy of Firestore on that field removes the event then.
   - `activityUsers` — a summary per user and per guest, named by the `userId` of the events: `count`, the number
     of its events, `lastAt`, the time of the latest one, and `guest`, whether it is a guest's, as the last batch
     said. (#130)

   The events of a batch and the summaries they change are written at once: all of them, or nothing. `count` grows
   by an increment, never by counting the events.
7. `GET /api/activity/users` answers the users with activity, newest activity first, each with its email, the time its
   account was made, `count` and `lastAt`; and the guests apart, newest activity first, each with its id, `count` and
   `lastAt`: `{ guests, users }` (`activityUsersSchema`). (#130) It needs the admin token in `X-Admin-Token`, 403
   without it, as the writes of the feature flags. (#120)
8. `GET /api/activity/users/:id/events` answers the events of one user or of one guest, page by page: 50 events, the
   newest first, and `next`, the id of the last one, which `?before=` takes for the earlier events; `null` when there
   are no more: `{ events, next }` (`activityEventsPageSchema`). An event is answered as it came, with no `expiresAt`.
   The same admin token, 403 without it. (#120)

## Analytics page

1. The owner reads the activity on `/admin/analytics#token=…`, a link with the admin token, as the flags page: the
   admin area checks the token once for both pages, and its navigation leads from one to the other. (#126)
2. The page reads the users (`GET /api/activity/users`) and shows them in the left panel: the guests apart, under «Not
   signed in», newest activity first, a row each with a person icon, «Visitor 9f3a» — the start of the guest's id —, the
   number of events and the last activity (#130); then the users, newest activity first, each with an avatar of its
   initial, its email, its number of events and its last activity («248 events · 5 min ago»). Above the rows: «4 users
   and 7 guests». The users are read once for an admin link: coming back to the page from the flags shows them at
   once, with no new read; another link reads them again. (#142)
3. A row is a link to the history of its user, `/admin/analytics/:id`, a guest's too; the hash goes with it, so
   the token stays. The row of the chosen user is marked. Choosing a user changes only the history: the page does
   not move. (#133)
4. With no user chosen, the right pane says «Choose a user». With one, it reads the user's history
   (`GET /api/activity/users/:id/events`) and shows, under the user's email («Visitor 9f3a» for a guest) and
   «248 events · since 2 Dec» («12 events · not signed in»), the events newest first:
   - by day — «Today · Tue 8 Dec», «Yesterday · Mon 7 Dec», «Sat 28 Nov»;
   - by session of a day — when it ran («14:02 – 14:31»), the device and whether the app ran installed («Desktop ·
     the installed app»);
   - an event a row — its time and a short line of three parts: the text of the event, a term in italics — a name
     of the code, a camelCase name written apart in words («Favorite toggle») — and, muted after « · », the fields of
     its payload as they are, `key: value`: «Clicked *Favorite toggle* · showId: 17861, showName: Dark, place: card,
     action: add», «Error shown: *Shows not loaded* · reason: connection», «Context changed · path: /, showCard:
     poster». (#131)

   A history read before shows at once, with no request, with the earlier events loaded for it. Choosing a user whose
   history is not read yet keeps the history shown, dimmed, until the new one comes, rather than a skeleton between
   the two; the skeleton shows only when there is no history to keep: the first user chosen, or the page opened on
   `/admin/analytics/:id`. (#142)
5. The earlier events load by themselves, a page at a time, once the history is scrolled to its end, on a desktop
   as on a phone: a line «Loading earlier events…» while they come, then they go below the ones shown. A history
   shorter than the pane reads on until it fills it. When the first event is shown, the last line says where the
   history starts: «The history starts here · 28 Nov, 18:40». (#131)
6. A phone shows one pane: the list until a user is chosen; then the history alone, with «All users» above it, back
   to the list, which comes with no page transition either. (#133)

## States

The activity itself has no state the user sees: the user's actions are reported in the background. The analytics
page:

| State | What the page shows |
|---|---|
| Users loading | A skeleton of the line below the title and four skeleton rows |
| Users failed | «Couldn’t load the users», with Retry |
| No events yet | «No events yet»: no user and no guest has an event |
| No user chosen | The list; on a desktop, «Choose a user» on the right |
| History loading | No history shown yet: the user's title and line, and skeletons of a day and two sessions |
| Next history loading | The title and line of the chosen user, and the history shown before, dimmed (#142) |
| History | The days, the sessions and the events |
| History failed | «Couldn’t load the history», with Retry; the list stays |
| Earlier events loading | The history, and below it «Loading earlier events…» with a spinner |
| Earlier events failed | The history stays; below it «Couldn’t load earlier events. Check your connection and try again.», with Retry |
| History start | The whole history, and below it «The history starts here · 28 Nov, 18:40» |

## Edge cases

- An event whose payload does not fit the schema of its name is refused, and so is an event with a name the registry
  does not list.
- A batch with one wrong event is refused whole: 400, and nothing is stored. (#119)
- A body over 64 KB is refused with 413, before it is read as JSON. (#119)
- The first context of a load of the tab, set before the flags have been read, carries the flags kept from the last
  visit, or the defaults; the flags read later come as a change. (#121, #139)
- A batch may hold the events of a guest who signed in midway: they go to two summaries, the guest's and the
  user's. (#119, #130)
- A browser that denies `localStorage` makes a new guest with each event, as it starts a session with each. (#130)
- The summary `activityUsers/anonymous` of the guests before #130 stays in the database: it has no `guest` and no
  account, so the answer leaves it out, as a forged id. (#130)
- A summary whose `userId` has no account and that is no guest's — a forged UUID — is left out of
  `GET /api/activity/users`; one with no `guest` field reads as no guest's. (#120, #130)
- `GET /api/activity/users/:id/events` refuses with 400 an id that is no UUID, `anonymous` too, and a
  `before` that is no id of a document. A user with no events, and a `before` whose event is no longer kept, get an
  empty page. (#120)
- A flag of `contextChanged` that the registry does not list is dropped, as in the feature flags; a value that does not
  fit its flag's schema refuses the event. (#139)
- A click on a marked control of the admin area goes with no context before it: those pages set none. (#139)
- An address with an id that is no user and no guest of the list — a mistyped link, or a user whose
  events are gone — is replaced by the list, `/admin/analytics`, once the users are read. (#126)
- A session that runs past midnight belongs to the day of its first event. (#126)
- A click inside a marked control — on its icon or its text — is the control's click. A click that the control stops
  (`stopPropagation`) is still reported: the listener hears it on the way down, before the control. (#134)
- A mistyped target is a target as any other: it is stored and shown in the history. An empty one
  (`data-activity=""`) is refused by the schema on the client and never sent. (#141)

## Decisions

- The registry is the one source of the events, as of the feature flags: an event cannot be added in one place and
  forgotten in another. (#118)
- The client names the user itself (`userId`), rather than the server reading it from a token: an event sent as the
  tab closes cannot wait for a token refresh, and a forged one spoils only the statistics. (#118)
- A payload never holds an email, a password or a token. (#118)
- `at` is in ms since the epoch, as `addedAt` of the favorites. (#118)
- `userId` is a UUID, as every id of the server: a forged id cannot name a path in Firestore. (#119)
- `lastAt` of a summary is the latest `at` of the last batch, written over the old one: a batch of older events
  that comes late, a send retried after a failure, moves it back until the next batch. Accepted, as the simplest
  write. (#119)
- The events are kept for 30 days, by a TTL policy of Firestore, so the database stays inside the free tier with no
  cleanup of our own. The policy was set once, by hand, with
  `gcloud firestore fields ttls update expiresAt --collection-group=activityEvents --enable-ttl
  --project=tv-shows-explorer`. (#119, #132)
- The client sends by `fetch` with `keepalive`, always, rather than `navigator.sendBeacon`: the same request as every
  other of `lib/api`, with its error on a failure, and it still reaches the server when the tab closes. (#121)
- `lib/activity` knows no user, no flag, no request and no event of the registry but those it tracks itself: a task
  (`connectActivity`) hands it on start the reads, the send, the schema of an event and the event that starts a
  session, as `lib/api` gets the session, so no lib module depends on another for the app's data. (#121)
- The client checks each event by the schema of the registry before it sends it, and drops one the schema refuses: the
  server refuses a batch whole, and a batch sent again after a failure would block the queue for good. (#121)
- A redirect is tracked as it happens: opening `/sign-in` signed in, or an unknown address, reports that address
  and then `/`. Accepted: the history shows what the tab opened. (#121)
- The session of a tab lives only in `sessionStorage`, read on each event, with no copy in memory: a browser that
  denies the storage starts a session with each event. Accepted: such a browser is rare, and the read costs next to
  nothing. (#121)
- The reads of the activity are closed by the admin token, the same check as the writes of the feature flags, and
  answer 403 without it. Their routes stay under `/api/activity`, laid out by the resource, not under `/api/admin`.
  (#120)
- A path of the API holds no word that the filter lists of ad blockers match (`analytics`, `collect`, `track`,
  `beacon`…): `POST /api/analytics/events` was blocked by the rule `/analytics/event` of the default lists, and the
  events of every user with a blocker were lost. So the resource is `/api/activity`, and the whole subject is named
  `activity`, so that the code, the API and Firestore say one name. A new path is checked against EasyList,
  EasyPrivacy, the uBlock filters and AdGuard before it is added. (#132)
- The events of a user come the newest first, as the analytics page shows them: the earlier ones load as the
  history scrolls down. A page starts after the document of the last event shown, not after its `at`: two events
  of one moment are neither lost nor shown twice. (#120)
- Reading the events of one user needs a composite index of `activityEvents` on `userId` ascending and `at`
  descending. It was made once, by hand, as the TTL policy, with
  `gcloud firestore indexes composite create --collection-group=activityEvents
  --field-config=field-path=userId,order=ascending --field-config=field-path=at,order=descending
  --project=tv-shows-explorer`. (#120, #132)
- A summary whose user has no account is left out rather than shown with no email: only a forged `userId` makes
  one, and its events say nothing about a real user. (#120)
- The search reports the clicks of its controls and what it shows — the results (`showsShown`) and an error
  (`errorShown`) — rather than events of its own steps (`searchOpened`, `queryTyped`, `searchDone`, `searchFailed`
  of #122, dropped): the history reads what the user did and what they saw. (#135, replacing #122)
- `found` of `showsShown` is the number of the shows of the genre shown, not of the whole query, so «page 2 of 5 …
  in Drama» is true. (#135)
- What is shown is reported by the code that shows it — the task that puts the answer on screen, the handler that
  shows a toast — not by an effect of the screen: an effect runs twice on mount in StrictMode and again on a remount
  over the same answer, and would need machinery against the duplicates. (#135)
- A control is marked when it is one element of the app's markup. A control inside a composite component of the
  ui-kit (a page button of `Pagination`) reports its click by one `trackEvent` line in the handler the app already
  passes, rather than the marks carried through the ui-kit's parts. The field of the start screen reports its click
  by hand too: the results screen takes its place before the click comes, and a focus by Tab reports a click as
  well. (#135)
- The client has one typed adapter of `lib/activity` for every event, `trackEvent(name, payload)`, not an adapter
  per event. (#135)
- The error screen of the search does not tell the reasons apart: the task that loads the shows knows the reason
  itself and sends it; a toast sends no reason. (#135)
- The analytics page shows the first page of a history, the 50 newest events; the earlier ones load as the history
  is scrolled to its end, from #131. (#126, #131)
- A guest is told apart by an id of their own, kept in `localStorage`, rather than by the session of a tab: one
  browser is one guest across its tabs and visits. The id is the `userId` of a guest's events, never `null`, and
  `guest` says whose it is, one name in the event and in the summary; no `visitorId` beside `userId`. A guest who
  signs in is tied to the user only by the session of the tab. (#130)
- The id of a guest lives only in `localStorage`, read on each event, with no copy in memory, as the session. (#130)
- The summaries of the guests are in `activityUsers`, marked by `guest`, rather than a collection of their own; the
  history of a guest is read by the same `userId`, with no new index. `guest` of a summary is written by each
  batch, the last one wins. (#130)
- A guest is shown as «Visitor 9f3a», the first 4 characters of their id. (#130)
- The events stored before #130, with no `guest`, are not kept readable. (#130)
- The texts of the events are written in one table of the client, a text per event of the registry: a new event
  with no text fails the typecheck. (#126)
- While the users load, the history of an id of the address is read too, even when the id turns out unknown and
  the page goes back to the list: that answer then changes nothing. Accepted: only a wrong link does it. (#126)
- The page never handles a refused token: the admin area checks it once, and a failure of the page's own reads
  shows its own failed state with Retry. (#126)
- A click is reported by marking its control, not by a `trackEvent` call in each handler: a mark is data in the
  markup, which no handler has to remember, and a click the handler never sees — a control that stops it — is still
  heard. One listener on `window`, in the capture phase, reads every mark. (#134) A control that cannot be marked
  is the exception, below. (#135)
- The mark is a data attribute, `data-activity`, rather than a prop of each component: any element takes it, of
  the ui-kit or of Chakra, and the listener reads it from the DOM with no knowledge of the components. (#134)
- The View writes the mark, as it writes `aria-label`: a mark is markup, not logic, so no function builds it and no
  Presenter hands it on. A function that built the props from a typed list of targets (#134) was no simpler than a
  `trackEvent` call in the handler. (#141)
- A target is a free name, not one of a list: no list is kept, in the code or here, and a mistyped target is stored
  and seen in the history rather than dropped silently by the client. A mark through a ui-kit component has a test
  of the attribute on the DOM element, as TypeScript does not check a hyphenated prop in JSX. (#141)
- The context of the events — the page and the flags — is an event of its own, `contextChanged`, sent when it
  changes and only with what changed, rather than the flags in every event and `pageViewed`: the events stay small,
  and the history reads the context from the event before. (#139)
- The context is sent only when the app sets it (`setContext`, from one effect on the address and the flags), as any
  event: `trackEvent` knows no context. Every page sets it on its first render, before any action of the user can
  track an event. (#139)
- `lib/activity` knows no field of the context: it compares any object of values, an object inside by its own
  values, and sends the ones that changed. (#139)
- The events of a tab keep their order by `at` alone, which grows by 1 ms when two events share a moment, rather
  than a number inside the session, which would need a new composite index of Firestore. (#139)
- Accepted (#139): a lost `contextChanged` leaves the context wrong until the next load of the tab; «every event
  with flag X on» is no longer a filter of Firestore; the events stored before #139 are not kept readable.
- The favourites are reported by the clicks of their controls alone: the bookmark (`favoriteToggle`) tells the show
  (`showId`, `showName`), where it sits (`place`: `card` or `list`) and what the press does (`action`: `add` or
  `remove`), and the favourites button (`favoritesOpener`) the opening of the list. A click that tells what it does
  needs no event of what follows: no `favoritesChanged` with the number of the favourites, no `drawerOpened`, and the
  closing of the list, by Escape or a click outside too, is not reported. A guest's press is the same click, with
  `guest` in the envelope; a change that fails is told by `errorShown`. Putting a show back in the open list is a
  click of its bookmark there, `place` `list` and `action` `add`; there is no Undo. (#136)
- The sign-in, the sign-up and the sign-out are reported by the clicks of their controls alone: «Sign in»
  (`signIn`), «Create account» (`signUp`) and «Sign out» (`signOut`); a form sent by Enter is a click of its button
  too. A form that the server refuses, or that gets no answer, tells it by `errorShown`; an error of a field, shown
  before any request, is not reported. There is no `signedIn` or `signedOut`: a sign-in that succeeded is read from
  the events after it, which carry the user's id in the same session of the tab. Accepted: a session that ended by
  itself — a refresh token the server refused — is not seen, as the user's history just stops. The fields of the
  forms are not reported, and the closed sign-up page has no event: the context holds the page and the flag. (#137)
- A row of the history is the text of its event, a term and the fields of its payload as they are, with no tables
  of texts inside the events: no names of the errors, of the pages, of the reasons or of the click targets. A
  target or an error is shown by its name in the code, written apart in words; a new value needs no new text. One
  describer per event stays, in a file of its own, and the table of them: a new event with no describer fails the
  typecheck, as #126 decided. (#131)
- The first `contextChanged` of a load of the tab lists every flag in its row: accepted, it is the whole context.
  No row of its own marks the start of a visit, and a change of a flag has no row of its own: it is its
  `contextChanged`. (#131)
- The earlier events load as the history is scrolled to its end, by a mark that the browser sees on screen
  (`IntersectionObserver`), not by a button «Show earlier». A failed page shows a line with Retry, not the mark again,
  which would ask again and again with no connection. (#131)
- The announcement banner shown is no event of its own: `contextChanged` already tells it, by the value of the
  `announcement` flag, and the banner is on every page but those of the admin area while the flag has a text.
  (#138)
- `lib/activity` reports the user coming back itself, by one listener of the tab's visibility, as it reports the
  clicks: the event is its own, and no unit of the app owns the tab. A look away of a minute or less is not a
  return: switching to another tab for a moment says nothing of the user. (#138)
- The install of the app (`appinstalled`) is not reported: the owner dropped it. (#138)
- The users and the histories read stay while the owner is on the flags page or on the list, for the admin link they
  were read by: coming back shows them at once. New activity shows after a reload of the page; refreshing from the
  page is a task of its own (#143). A history kept dimmed while the next one loads, rather than a skeleton: the answer
  comes in 100–250 ms, and a skeleton for a frame or two only blinks. (#142)
