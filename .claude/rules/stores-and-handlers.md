# Stores and handlers

The owner's preferences for Zustand stores and for the handlers that call tasks. How the preferences are collected:
`code-style.md`.

## Stores

- A Zustand store keeps an action only in the cases below. Everything else a task or a plain function writes with
  `useXStore.setState(…)`: no setter that only repeats `set({ x })`. (#45)
  - A Presenter calls it through the store hook (`setIsOpen`). (#45)
  - It holds logic of the data itself (`addFavorite` keeps the list ordered by `addedAt`; `forgetSearch` knows what
    «no search» is). (#45)
  - It reads the store's data by id (`findFavorite(id)`), not a `find` repeated at each caller. (#64)
  - It removes by id (`forget(id)`), not a `setState` with a `filter` at the caller. (#56, #67)
- An action names its subject in one word, not the store's whole name: `rememberRemoved`, `forgetRemoved(id)`,
  `clearRemoved`, `findRemoved(id)` for the removed rows in `useFavoritesStore`, not `rememberRemovedFavorite`.
  (#56, #67)
- The data of one subject lives in one store, not a store per piece: the favourites, the rows removed in the open list
  and the show a guest asked to add are fields of `useFavoritesStore`. Only UI state that has nothing to do with the
  data (whether the drawer is open) has a store of its own. (#67)

## Handlers

- A handler that calls a task and shows what follows on the screen (toasts, Undo) is a plain function in its own
  file in `_logic/` (`toggle/toggle.ts`, with its part `toggle/undo.ts`), with its own test; the Presenter only reads
  the store and calls it. A hook that only hands the Presenter what it returns is not written. (#51)
- What such a handler decides by — whether the show is saved, for the toast and Undo — is read from the store at the
  press (`useFavoritesStore.getState().findFavorite(id)`), not from a value of the render: a render can be stale
  between two quick presses. (#64)
