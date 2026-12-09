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
   | `userId` | The user, or `null` for a guest |
   | `flags` | The value of every feature flag at the moment of the event |

3. A client sends events in batches, `{ events }`, of 1 to 100 events. (#118)
4. The events of the app:

   | Event | Payload | When |
   |---|---|---|
   | `sessionStarted` | `device`: `desktop` or `phone`; `installed`: whether the app runs installed | A tab opened the app |
   | `pageViewed` | `path`: the address of the page, from `/` | A page was opened |

## States

The analytics has no state the user sees: the user's actions are reported in the background.

## Edge cases

- An event whose payload does not fit the schema of its name is refused, and so is an event with a name the registry
  does not list.
- A batch with one wrong event is refused whole.
- A flag missing from the event's `flags` reads as its default, and a flag the registry does not list is dropped, as
  in the feature flags.

## Decisions

- The registry is the one source of the events, as of the feature flags: an event cannot be added in one place and
  forgotten in another. (#118)
- The client names the user itself (`userId`), rather than the server reading it from a token: an event sent as the
  tab closes cannot wait for a token refresh, and a forged one spoils only the statistics. (#118)
- A payload never holds an email, a password or a token. (#118)
- `at` is in ms since the epoch, as `addedAt` of the favorites. (#118)
