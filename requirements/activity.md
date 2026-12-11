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
2. Every event has the same envelope (#118):

   | Field | What it holds |
   |---|---|
   | `name` | The name of the event in the registry |
   | `payload` | What the event tells, by the schema of its name |
   | `at` | When it happened, in ms since the epoch |
   | `sessionId` | The session of the tab, a UUID |
   | `userId` | The user's id, a UUID, or `null` for a guest |
   | `flags` | The value of every feature flag at the moment of the event |

3. A client sends events in batches, `{ events }`, of 1 to `MAX_ACTIVITY_BATCH` (100) events, to
   `POST /api/activity/events`. The endpoint needs no token and no session; it answers 204 with no body. (#118,
   #119, #121)
4. The events of the app:

   | Event | Payload | When |
   |---|---|---|
   | `sessionStarted` | `device`: `desktop` or `phone`; `installed`: whether the app runs installed | A tab opened the app |
   | `pageViewed` | `path`: the address of the page, from `/` | A page was opened |
   | `searchOpened` | — | The search was opened: the start screen gave way to the results screen |
   | `queryTyped` | `query`: the query, trimmed | Typing stopped, and the query is searched for |
   | `searchDone` | `query`; `found`: the number of the shows found, 0 when nothing was found | The answer of a search is shown |
   | `searchFailed` | `query`; `reason`: `connection`, `tvmaze` or `server` | The failure of a search is shown |

   `sessionStarted` names the device by its screen: a touch screen (`pointer: coarse`) is a `phone`, a tablet's too;
   the app runs installed when it is shown standalone (`display-mode: standalone`, or `navigator.standalone` on iOS).
   (#121)

   The reason of a failed search is told by its error: `tvmaze` when the server answers 502 (TVmaze did not answer
   it), `server` for another status or an answer the client cannot read, and `connection` when the request got no
   answer. A search whose answer a later search took the place of reports neither `searchDone` nor `searchFailed`.
   (#122)

5. The client tracks (#121):

   - an event with the envelope of its moment: the time, the session of the tab, the signed-in user and the flags;
   - `pageViewed` for every page the tab opens, except the pages of the admin area (`/admin…`), which are the
     owner's;
   - `sessionStarted` once per session of the tab, before its first event; a tab that tracks nothing — one that only
     shows the admin area — starts no session. The session is kept in the tab (`sessionStorage`): a reload keeps
     it, closing the tab ends it.

   The events wait in a queue and go every 5 s, a batch at a time, and the whole queue at once when the tab is
   hidden, as it may be closing. A batch that fails goes back to the front of the queue and is sent again; the
   queue keeps at most 500 events, dropping the oldest. Tracking never throws and never waits: it only puts the
   event into the queue.
6. The server keeps, in Firestore (#119):

   - `activityEvents` — a document per event: the event as it came, and `expiresAt`, 30 days after the server
     received it. A TTL policy of Firestore on that field removes the event then.
   - `activityUsers` — a summary per user, named by the user's id, and one for all the guests, `anonymous`:
     `count`, the number of the user's events, and `lastAt`, the time of the latest one.

   The events of a batch and the summaries they change are written at once: all of them, or nothing. `count` grows
   by an increment, never by counting the events.
7. `GET /api/activity/users` answers the users with activity, newest activity first, each with its email, the
   time its account was made, `count` and `lastAt`; and the guests apart, as one group, `null` before any guest
   has an event: `{ anonymous, users }` (`activityUsersSchema`). It needs the admin token in `X-Admin-Token`, 403
   without it, as the writes of the feature flags. (#120)
8. `GET /api/activity/users/:id/events` answers the events of one user, or of the guests for `anonymous` as the
   id, page by page: 50 events, the newest first, and `next`, the id of the last one, which `?before=` takes for
   the earlier events; `null` when there are no more: `{ events, next }` (`activityEventsPageSchema`). An event is
   answered as it came, with no `expiresAt`. The same admin token, 403 without it. (#120)

## States

The activity has no state the user sees: the user's actions are reported in the background.

## Edge cases

- An event whose payload does not fit the schema of its name is refused, and so is an event with a name the registry
  does not list.
- A batch with one wrong event is refused whole: 400, and nothing is stored. (#119)
- A body over 64 KB is refused with 413, before it is read as JSON. (#119)
- An event tracked before the flags have been read carries the flags kept from the last visit, or the defaults.
  (#121)
- A batch may hold the events of a guest who signed in midway: they go to two summaries, `anonymous` and the
  user's. (#119)
- A summary whose `userId` has no account — a forged UUID — is left out of `GET /api/activity/users`. (#120)
- `GET /api/activity/users/:id/events` refuses with 400 an id that is neither a UUID nor `anonymous`, and a
  `before` that is no id of a document. A user with no events, and a `before` whose event is no longer kept, get an
  empty page. (#120)
- A flag missing from the event's `flags` reads as its default, and a flag the registry does not list is dropped, as
  in the feature flags.

## Decisions

- The registry is the one source of the events, as of the feature flags: an event cannot be added in one place and
  forgotten in another. (#118)
- The client names the user itself (`userId`), rather than the server reading it from a token: an event sent as the
  tab closes cannot wait for a token refresh, and a forged one spoils only the statistics. (#118)
- A payload never holds an email, a password or a token. (#118)
- `at` is in ms since the epoch, as `addedAt` of the favorites. (#118)
- `userId` is a UUID, as every id of the server: a forged id cannot name a path in Firestore, or the anonymous group.
  (#119)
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
- The client checks each event by the schema of the registry before it sends it, and drops one the schema refuses: the server
  refuses a batch whole, and a batch sent again after a failure would block the queue for good. (#121)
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
- Of the search, only opening it, the typed query and the answer of a search are reported. Clearing the search,
  choosing a genre and changing the page are not: the owner decided these events are enough for now. (#122)
