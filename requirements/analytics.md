# Analytics

## Purpose

The owner sees what the users do in the app: every significant action of a user, signed in or not, is reported to
the server, and the owner reads the history of each user on a page of the admin area.

## Behaviour

1. Every event of the app is listed in one registry, in the shared package (`shared/src/analytics/`): its name and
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

3. A client sends events in batches, `{ events }`, of 1 to `MAX_ANALYTICS_BATCH` (100) events, to
   `POST /api/analytics/events`. The endpoint needs no token and no session; it answers 204 with no body. (#118,
   #119, #121)
4. The events of the app:

   | Event | Payload | When |
   |---|---|---|
   | `sessionStarted` | `device`: `desktop` or `phone`; `installed`: whether the app runs installed | A tab opened the app |
   | `pageViewed` | `path`: the address of the page, from `/` | A page was opened |

   `sessionStarted` names the device by its screen: a touch screen (`pointer: coarse`) is a `phone`, a tablet's too;
   the app runs installed when it is shown standalone (`display-mode: standalone`, or `navigator.standalone` on iOS).
   (#121)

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

   - `analyticsEvents` — a document per event: the event as it came, and `expiresAt`, 30 days after the server
     received it. A TTL policy of Firestore on that field removes the event then.
   - `analyticsUsers` — a summary per user, named by the user's id, and one for all the guests, `anonymous`:
     `count`, the number of the user's events, and `lastAt`, the time of the latest one.

   The events of a batch and the summaries they change are written at once: all of them, or nothing. `count` grows
   by an increment, never by counting the events.

## States

The analytics has no state the user sees: the user's actions are reported in the background.

## Edge cases

- An event whose payload does not fit the schema of its name is refused, and so is an event with a name the registry
  does not list.
- A batch with one wrong event is refused whole: 400, and nothing is stored. (#119)
- A body over 64 KB is refused with 413, before it is read as JSON. (#119)
- An event tracked before the flags have been read carries the flags kept from the last visit, or the defaults.
  (#121)
- A batch may hold the events of a guest who signed in midway: they go to two summaries, `anonymous` and the
  user's. (#119)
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
  `gcloud firestore fields ttls update expiresAt --collection-group=analyticsEvents --enable-ttl`. (#119)
- The client sends by `fetch` with `keepalive`, always, rather than `navigator.sendBeacon`: the same request as every
  other of `lib/api`, with its error on a failure, and it still reaches the server when the tab closes. (#121)
- `lib/analytics` knows no user, no flag, no request and no event of the registry but those it tracks itself: a task
  (`connectAnalytics`) hands it on start the reads, the send, the schema of an event and the event that starts a
  session, as `lib/api` gets the session, so no lib module depends on another for the app's data. (#121)
- The client checks each event by the schema of the registry before it sends it, and drops one the schema refuses: the server
  refuses a batch whole, and a batch sent again after a failure would block the queue for good. (#121)
- A redirect is tracked as it happens: opening `/sign-in` signed in, or an unknown address, reports that address
  and then `/`. Accepted: the history shows what the tab opened. (#121)
- The session of a tab lives only in `sessionStorage`, read on each event, with no copy in memory: a browser that
  denies the storage starts a session with each event. Accepted: such a browser is rare, and the read costs next to
  nothing. (#121)
