# Stores and handlers

The owner's preferences for Zustand stores and for the handlers that call tasks. How the preferences are collected:
`code-style.md`.

## Stores

- A store is closed: a folder named as it (`favoritesStore/`) with the store object, `reads`, `writes` and `index`,
  as the simple-architecture rule of closed store access says; `"storeAccess": "closed"` for the client. The store
  object holds data only; the rest of the app reads and changes it only through the reads and writes of its index.
  (#74)
- The index of a store re-exports its reads and writes whole, `export * from "./reads"` and `"./writes"`, not by
  name: those files export only the API of the store, so a list in the index would repeat them. So does a holder of
  lib built as a store (`lib/activity/core/config/`). (#146)
- Every read has both its read function and its read hook, one line each, even when nothing calls one of them yet
  (`getAccessToken` and `useAccessToken`, `getRequest` and `useRequest`): no exceptions to remember. (#74)
- A store keeps its fields flat, each with a read of its own, not one object that holds them all and that a read
  returns whole: `accessToken`, `refreshToken` and `user` in `sessionStore`, not `session`. (#74)
- A read is named by what the data means, not by the field: `useSearchValue` for what the field holds,
  `useAskedQuery`, `useAskedGenre` and `useAskedPage` for what was sent to the server; `useEmail` rather than
  `useSession()?.user.email` at the caller. (#74)
- The number of items of a list is a read of its own (`useFavoritesCount`, `useRemovedCount`), even with one caller:
  it is a reading of the store's data, not a computation of the caller. (#74)
- The logic of the data lives in the write: `addFavoriteInStore` keeps the list ordered by `addedAt`,
  `forgetSearchInStore` knows what «no search» is, `removeFavoriteInStore(id)` removes by id; and a read by id is a
  read of the store (`getFavoriteById(id)`), not a `find` repeated at each caller. (#45, #56, #64, #67, #74)
- A write is a plain setter of one field (`setTokenInStore`, `setStatusInStore`), not one write that changes several
  fields at once; a task calls the setters it needs. (#99)
- A read or a write names its subject in one word, not the store's whole name: `rememberRemovedInStore`,
  `forgetRemovedInStore(id)`, `clearRemovedInStore`, `getRemovedById(id)` for the removed rows in `favoritesStore`,
  not `rememberRemovedFavoriteInStore`. (#56, #67, #74)
- The data of one subject lives in one store, not a store per piece: the favourites and the rows removed in the open
  list are fields of `favoritesStore`. Only UI state that has nothing to do with the data (whether the drawer is
  open) has a store of its own. (#67)

## Handlers

- A handler that calls a task and shows what follows on the screen (toasts, Undo) is a plain function in its own
  file in `_logic/` (`toggle/toggle.ts`, with its part `toggle/undo.ts`), with its own test; the Presenter only reads
  the store and calls it. A hook that only hands the Presenter what it returns is not written. (#51)
- What such a handler decides by — whether the show is saved, for the toast and Undo — is read from the store at the
  press (`getFavoriteById(id)`), not from a value of the render: a render can be stale between two quick presses.
  (#64)
- A handler goes to a child by props only when several children share it (`onSave` of `FlagRow` for every
  control); a handler of one child lives in that child's `_logic/` and its Presenter calls it
  (`FlagReset/_logic/resetFlag`), with its task in `_logic/_tasks/`. (#99)
- A handler that reads the store to call a task is a task of its own (`recheckFlagsToken` reads the token and checks
  it again); the Presenter only hands it on. (#99)
- An activity event is sent where the action happens — the handler, or the task that shows the result
  (`loadShows` sends `showsShown`) — not from an effect with machinery against duplicates, and not by marks carried
  through a composite ui-kit component. (#135)
- What the user does is reported as a click by the marks of its control (`data-activity` and its `data-activity-*`),
  first of all; an event of its own, or a `trackEvent` call, only in an edge case the marks cannot tell: an error
  shown, a control that cannot be marked. A click that tells what changed (`data-activity-action="add"`) needs no
  event of the change after it, `favoritesChanged`, nor of what it opens, `drawerOpened`. (#136)
- What the context of the events already tells gets no event of its own: the announcement banner on screen is read
  from the `announcement` flag of `contextChanged`, not from a `bannerShown`. (#138)
