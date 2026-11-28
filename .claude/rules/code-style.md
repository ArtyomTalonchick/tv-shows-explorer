# Code style

The owner's preferences for code, collected task by task. Where a linter can hold a rule, it does; the rest is
followed by hand. A new preference the owner states during a task is added here when the task closes (see
`## Close` in `.claude/gh-tasks/rules.md`), with the issue it came from.

## Formatting (Prettier + ESLint)

- Prettier formats the code; lines up to 120 characters. A tag, parameter list, destructuring or object that does
  not fit goes one item per line. (#8)
- `if` / `else` always have a block, and the body is on its own line; no inline `if (x) return;`. ESLint `curly`. (#8)
- `async` / `await` with `try` / `catch`, never `.then` chains. ESLint `promise/prefer-await-to-then`. (#8)
- A component always has a body: `=> { return (…); }`, so adding a Presenter later changes one line. ESLint
  `no-restricted-syntax`. (#8)
- Indent with 4 spaces: Prettier `tabWidth: 4`, and `.editorconfig` for every editor. (#27)
- A Hono route table puts each call on its own line, under `// prettier-ignore`, so adding a route changes one
  line. (#27)

## Code

- A function declares its return type, so a reader sees what it returns without scrolling to its end. ESLint
  `@typescript-eslint/explicit-function-return-type`; callbacks typed by their place (`onClick={() => …}`,
  `.map(…)`) and tests are left out. (#19)
  - A component is typed by its variable: `export const Chip: FC<ChipProps> = (props) => { … }`, with
    `import type { FC } from "react"`; never `function Name()`. ESLint `no-restricted-syntax`.
  - A hook that returns an object has an exported named type, `UseRequestResult<P, T>`; a `usePresenter` has a
    local `UsePresenterResult`, reusing the props type where it passes props on
    (`Omit<ChipProps, "selected"> & { … }`). A comment on a returned field goes on the type's field.
  - A function inside a hook says it too: `const select = (next: string | null): void => { … }`.
  - Except a one-line function that only calls another one and waits for nothing: `const handleRetry = () => void
    loadShows();`, with no return type; `void` says that no one waits for the call. A function with more than one
    call keeps its body and its return type. ESLint `allowConciseArrowFunctionExpressionsStartingWithVoid`. (#48)

- `const` over `let`. A value chosen by several branches is an IIFE with early returns, not a `let` reassigned in
  `if` / `else`: (#8)

  ```ts
  const status = ((): SearchStatus => {
    if (query === "") {
      return "idle";
    }
    return "loading";
  })();
  ```

- A condition of more than two parts gets a name: a constant, or a function when it is repeated or asked in more
  than one place (`hasShows(answer)`, `const asked = next === query && answered`). (#55)

- A collection is walked by its own methods — `forEach`, `map`, `filter`, `reduce` — not by `for...of` or
  `for...in`; a test over several inputs is `it.each`. ESLint `no-restricted-syntax`. (#26)

- One statement does one thing: a value is assigned on one line and used or exported on the next, not assigned
  inside an expression: (#26)

  ```ts
  globalStore.searchCache ??= new Map<string, CachedSearch>();
  export const searchCache = globalStore.searchCache;
  ```

- A component that wraps a Chakra element takes that element's props, and declares only what it adds or changes:
  `Omit<HTMLChakraProps<"input">, "value" | "onChange" | "size"> & { value: string; onChange: (value: string) => void; … }`.
  The Presenter passes the rest on (`...inputProps`); the View spreads it after the component's own styles, so a
  caller can change one, and before the attributes the component relies on, so a caller cannot replace them. `ref` is
  declared by hand: Chakra's prop types leave it out. (#18)
- One component per screen and per state (loading, list, empty, error); the parent only chooses which to render. (#8)
- A View that shows one child of several by a key its Presenter chose reads it from a table of components above the
  View, checked with `satisfies Record<Key, FC>`, not a chain of `key === "…" &&`. The key's type is a named type
  exported from the Presenter's file; `UsePresenterResult` stays local: (#64)

  ```tsx
  // FavoritesDrawer.tsx
  const CONTENTS = {
    guest: FavoritesGuest,
    empty: FavoritesEmpty,
    list: FavoritesList,
  } satisfies Record<FavoritesContent, FC>;
  // View: const Content = CONTENTS[content]; … <Content />
  ```

- A part with logic of its own — a badge that reads the store, decides whether it shows and picks its tone — is a
  child component with its own Presenter (`FavoritesOpener/FavoritesCount`, `FavoritesDrawer/FavoritesTitle`), not
  values the parent reads and hands down. It decides itself whether it shows, and returns `null` (or its plain
  form) when not; the parent renders it with no condition. (#64)

- A Presenter hands a child its props ready, typed by the child's props type, and the View spreads them; the View
  does not take values apart only to put them back together: (#9)

  ```ts
  const pagination: PaginationProps | null = pageCount > 1 ? { page, perPage, total, onPageChange } : null;
  // View: {pagination && <Pagination {...pagination} />}
  ```

  The ternary is only one form. When the child gets nothing in some case and its ready props are longer than a line
  or need a handler of their own, the Presenter returns early — `if (pageCount <= 1) { return null; }` — and builds
  the props after it, for the case that shows the child. (#50)

  When the child is the component's whole markup, the Presenter returns the child's props itself, with no wrapper
  around them: `usePresenter = (): PaginationProps | null`, read in the View as `const pagination = usePresenter();`.
  (#76)

- Styles that depend on a variant (`size`, `tone`) are a table in the component file, above the View: they are pure
  presentation. The Presenter returns only the ready key — the variant with its default applied, or a key it chose
  (`count === 0 ? "zero" : "some"`) — and the View reads the row. The table is checked with `satisfies Record<…>`
  whose keys come from the props type and whose values are Chakra prop types, not only `as const`: a misspelt
  style or a missing variant is then a type error. Values are not checked against the tokens (no `strictTokens`);
  the editor's hints are enough. (#12, #47)

  ```tsx
  // SearchInput.tsx, above the View
  type Size = NonNullable<SearchInputProps["size"]>;
  const SIZE_STYLES = {
    md: { root: { py: "3" }, input: { fontSize: "lg" } },
    sm: { root: { py: "2" }, input: { fontSize: "md" } },
  } satisfies Record<Size, { root: HTMLChakraProps<"label">; input: HTMLChakraProps<"input"> }>;
  // View: const { size } = usePresenter(props); <chakra.label … {...SIZE_STYLES[size].root}>
  ```

- A handler that calls a task and shows what follows on the screen (toasts, Undo) is a plain function in its own
  file in `_logic/` (`toggle/toggle.ts`, with its part `toggle/undo.ts`), with its own test; the Presenter only reads the store and calls it.
  A hook that only hands the Presenter what it returns is not written. (#51)
- What such a handler decides by — whether the show is saved, for the toast and Undo — is read from the store at the
  press (`useFavoritesStore.getState().findFavorite(id)`), not from a value of the render: a render can be stale
  between two quick presses. (#64)
- A result that can succeed or fail is a flat object with a flag and a nullable field, not a union checked with
  `in`: `{ data: T | null; failed: boolean }`, read as `if (shown.failed)` and `shown?.data ?? []`. (#16)
- The simplest code that does the job. A rare case that the next load puts right (two presses within a fraction of a
  second) is accepted and written down under `## Decisions`, not handled with machinery of its own: no request
  queue, no store of pending requests. (#41)
- Cancelling a request, dropping a late answer and Retry live in the task that makes the request
  (`tasks/search/loadShows`): Retry calls the task again. The transport (`fetch`, the non-2xx check, `json()`) is
  `fetchJson` of the shared package (`shared/src/http/`), one for both apps: generic I/O, which by the architecture
  rules only a task calls. (#16, #30, #35, #42, #73)
- Data that crosses the network is checked by a Zod schema on both sides. The server checks a request
  by `withValid({ json | query | param: schema }, handler)`, not a `zValidator` repeated in each route; the client
  reads an answer by `fetchJson(url, schema)`, where the schema is always given, with no default, so a forgotten
  one is a type error. A form is checked by `zodResolver` with the same schema, and its texts stay on the client. (#31)
  A schema lies in `shared/` when both apps need it or the type it gives; one only the server uses, with no type the
  client needs (the path of a favorite, `favoriteParamsSchema`), lies on the server. (#73)
- A Zustand store keeps an action only when a Presenter calls it through the store hook (`setIsOpen`), or when it
  holds logic of the data itself (`addFavorite` keeps the list ordered by `addedAt`; `forgetSearch` knows what «no
  search» is). Everything else a task or a plain function writes with `useXStore.setState(…)`: no setter that only
  repeats `set({ x })`. (#45) A read of the store's data by id is such an action too (`findFavorite(id)`), not a
  `find` repeated at each caller. (#64) A removal by id is such an action too (`forget(id)`), not a `setState` with a
  `filter` at the caller. An action names its subject in one word, not the store's whole name: `rememberRemoved`,
  `forgetRemoved(id)`, `clearRemoved`, `findRemoved(id)` for the removed rows in `useFavoritesStore`, not
  `rememberRemovedFavorite`. (#56, #67)
- The data of one subject lives in one store, not a store per piece: the favourites, the rows removed in the open list
  and the show a guest asked to add are fields of `useFavoritesStore`. Only UI state that has nothing to do with the
  data (whether the drawer is open) has a store of its own. (#67)
- One prop that says where a component sits (`place: "card" | "list"`) replaces a look variant plus a behaviour
  flag: the component derives both its styles and what it does from it. No unclear flags such as `inList` or
  `announce`. (#56)
- A request sends the value always (`PUT` with `{ addedAt }`, the old one or now), rather than branching on whether
  there is one to send. (#56)
- A function's name and its return type say the same thing: `issueTokens` returns `SessionTokens`. When callers
  need more than that, a second function adds it under its own name and type (`startSession` returns
  `SessionResponse`, the tokens and the user), rather than the first one returning more than its name says. (#69)
- Markup comes from a component, never from a plain function or constant that returns JSX. A component whose whole
  markup depends on a case returns early — `if (…) { return …; } return …;` — not `return x ? <A /> : <B />`. (#62)
- A function type that more than one file names is one named type, not a signature repeated at each: `PresentChange`
  in `types/`, named for what it does in general, not for the one subject that needs it first. (#77)
- A function that a caller hands on as a callback takes its setting first and gives back the callback:
  `withViewTransition(type)(update)`, passed as `withViewTransition(GENRE_CHANGE_TRANSITION)`, not wrapped in an arrow
  or a file of its own. (#77)

## Texts

- An error says what to do to put it right, or the rule to meet, not what is wrong: «Enter an email like
  name@example.com», «The password needs at least 8 characters», «Enter the same password again», not «The passwords
  don't match». (#81)

## Styles

- A component's styles are style props in its own JSX, not a recipe in the theme. A style repeated inside a
  component becomes a child component (`Pagination/PageButton`), not a shared style object. (#9)
- The theme holds only what is global: tokens, text styles, global CSS, and overrides of Chakra's own components
  (button, skeleton, spinner). (#9)
- An asset has one source: icons are the design sprite, not copies of its paths in code. (#8)
- A view transition: lib gives only the mechanism (`withViewTransition`, `viewTransitionTypeSelector`, and in the
  theme what every transition shares); each scenario is the app's. It has its own type, a constant in the
  `constants.ts` of the unit that starts it (or of the common ancestor of its users), and its styles are a child
  `Transition` (an Emotion `<Global>`, nested under `viewTransitionTypeSelector(type)`) of the unit that renders both
  the before and the after: `SearchPage/Transition` for the screen swap. A unit with several scenarios has a child
  per scenario, named by it, each with its own Presenter, not one `Transition` holding them all:
  `ResultsList/GenreChangeTransition`, `ResultsList/PageChangeTransition`. Each scenario turns off its own animations
  for reduced motion, by the same selectors. (#77, #79)
- A part of the page that several scenarios treat alike is a shared transition the scenarios render with their type,
  not a rule repeated in each, and not a rule in the part itself, which would then know every scenario:
  `ResultsScreen/_components/SearchBarOnTopTransition` keeps the header above the results that move under it. (#79)
- A view transition animates only what changes, and as briefly as it reads: while it runs, the page takes no clicks.
  The rest of the page stays in place with no animation (`animation: none` on its groups), and two pictures of one
  place never lie on top of each other: the old one goes at once, or before the new one comes. (#79)
- A transition is short, and an empty moment in it — a frame with no content between the old and the new — is as
  short as can be: the new content starts to come while the frame still moves, as soon as it no longer sticks out of
  the frame, not after the frame stops. `AuthCardTransition`: the card changes its height in `normal`, its content
  fades in from `fast / 3`. A step with nothing to show is cut, not waited out. (#78)

## Imports and files

- `~/` is `src/`. Code of the own folder and own children is imported relatively; anything further through `~/`. (#8)
- Imports go in three groups, with no empty line between them: packages first (`hono`, `react`, and the workspace's
  `@tv-shows-explorer/shared`), then `~/`, then relative paths. ESLint `import-x/order`. (#27)
- Tests live in `__tests__/` next to the code they test, never beside source files. A test imports the code of the
  folder that holds `__tests__/` relatively (`../useShowsRequest`), anything else through `~/`. (#8)
- A route handler is a folder named by its method and path (`getFavorites`, `putFavoritesById`); the path itself is
  written only in the table of its level (`favorites.ts`). (#27)
- Everything the client and the server share lives in `shared/`, in a folder per subject (`credentials/`,
  `favorites/`, `session/`, `shows/`), one thing per file; `shared/src/index.ts` re-exports them. Not a flat heap of
  files in `src/`. (#61) The index re-exports each subject file whole, with `export *`. A pattern several schemas
  repeat is one schema in `shared/src/primitives/` (`wholeNumberTextSchema.ts`), a folder named by what it is, not
  by a subject such as `url/`. (#31)
- A schema is not a constant: it lies in the folder of its subject (`tasks/tvmaze/tvmazeShowSchema.ts`), not in
  a constants file, and not in a root `schemas/` folder. (#31) Its file is named as the schema it holds, in `shared/`
  as in the apps: `shows/showSchema.ts` holds `showSchema`, not `shows/show.ts`. (#75)
- The app's tasks folder is grouped by subject too, a subject inside a wider one where it belongs to it:
  `tasks/session/startSession`, `tasks/session/jwt/verifyToken`, not `tasks/jwt/` next to `tasks/startSession`. (#69)

## Tools

- Familiar, standard tools over clever ones: Prettier and ESLint presets, the browser's View Transitions API
  rather than an animation library for one transition. (#8)
- A new library is chosen as the most modern and simple of the established ones, not the oldest: Hono on web
  standards rather than Express for the server. (#24)
- A form is built on react-hook-form: its values, touched fields, errors and submit state are the library's, not
  hand-written state. (#62)
- A tool's config lists every key, even one equal to its default (`"tasks": "_tasks"` in
  `.claude/simple-architecture/config.json`), so the whole setting is read in one place. (#37)
- An env file (`.env`, `.env.production`, …) never goes to git, even when what it holds is public: `.gitignore` keeps
  `.env*` out, an example is `.env.example`, and CI passes the values from repository variables or secrets. (#44)
