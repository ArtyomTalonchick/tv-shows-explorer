# Code style

The owner's preferences for code, collected task by task. Where a linter can hold a rule, it does; the rest is
followed by hand. A new preference the owner states during a task is added when the task closes (see `## Close` in
`.claude/gh-tasks/rules.md`), with the issue it came from, to the file of its subject:

- `code-style.md`, this file — the language: formatting, functions, values, imports and files, tools.
- `components.md` — components, Presenter and View, styles, forms, texts.
- `view-transitions.md` — view transitions.
- `stores-and-handlers.md` — Zustand stores and the handlers that call tasks.
- `network-and-server.md` — tasks and requests, schemas, the shared package, the server's routes.

## Formatting (Prettier + ESLint)

- Prettier formats the code; lines up to 120 characters. A tag, parameter list, destructuring or object that does
  not fit goes one item per line. (#8)
- `if` / `else` always have a block, and the body is on its own line; no inline `if (x) return;`. ESLint `curly`. (#8)
- `async` / `await` with `try` / `catch`, never `.then` chains. ESLint `promise/prefer-await-to-then`. (#8)
- Indent with 4 spaces: Prettier `tabWidth: 4`, and `.editorconfig` for every editor. (#27)
- The table of the routes in `App` keeps a route a line, under `{/* prettier-ignore */}`, as a Hono route table does
  (`network-and-server.md`), even when a line of it runs past 120 characters: the table reads as a table. (#133)

## Functions

- A function declares its return type, so a reader sees what it returns without scrolling to its end. ESLint
  `@typescript-eslint/explicit-function-return-type`; callbacks typed by their place (`onClick={() => …}`,
  `.map(…)`) and tests are left out. (#19)
  - A component is typed by its variable: see `components.md`.
  - A hook that returns an object has an exported named type, `UseRequestResult<P, T>`; a `usePresenter` has a
    local `UsePresenterResult`, reusing the props type where it passes props on
    (`Omit<ChipProps, "selected"> & { … }`). A comment on a returned field goes on the type's field.
  - A function inside a hook says it too: `const select = (next: string | null): void => { … }`.
  - Except a one-line function that only calls another one and waits for nothing: `const handleRetry = () => void
    loadShows();`, with no return type; `void` says that no one waits for the call. A function with more than one
    call keeps its body and its return type. ESLint `allowConciseArrowFunctionExpressionsStartingWithVoid`. (#48)
- A parameter typed by an object written in place gets a named type above the function, not the literal inside the
  parameter list: `type RequestApiInit = JsonRequestInit & Pick<ApiOptions, "accessToken">`,
  `type DeleteFavoritesByIdParams = ApiOptions & { id: number }`. An intersection of named types alone
  (`ShowsQuery & ApiOptions`) stays in place. (#104)
- A function's name and its return type say the same thing: `issueTokens` returns `SessionTokens`. When callers
  need more than that, a second function adds it under its own name and type (`startSession` returns
  `SessionResponse`, the tokens and the user), rather than the first one returning more than its name says. (#69)
  A function's name is a verb and differs from the value it returns, so a reader tells which is which:
  `readTrackedClick` returns `TrackedClick`, never one name for both. (#134, its example replaced in #141)
  A function that reads every item of a kind says so in its name, apart from the one that reads one item:
  `useAllFeatureFlags` next to `useFeatureFlag(name)`; not `getFeatureFlags` next to `getFeatureFlag`, one letter
  apart. (#139)
  A function that reads or makes a thing only when it is not there yet, and otherwise does nothing, is `ensure…`:
  `ensureFeatureFlags` asks for the flags if no one has, `ensureUserHistory` shows a history read before with no
  request. `load…` and `refresh…` read every time they are called (`loadShows`, `refreshFeatureFlags`). (#142)
- A function type that more than one file names is one named type, not a signature repeated at each: `PresentChange`
  in `types/`, named for what it does in general, not for the one subject that needs it first. (#77)
- A callback of a collection method with a body of its own — several lines, a wait, a condition — is a named function
  above its user, not an arrow written inside the call: `summaries.filter(…).map(withAccount)`, where `withAccount`
  reads the account of one summary. A one-line callback stays inline. (#120)
- A function that a caller hands on as a callback takes its setting first and gives back the callback:
  `withViewTransition(type)(update)`, passed as `withViewTransition(RESULTS_CHANGE_TRANSITION)`, not wrapped in an
  arrow or a file of its own. (#77)
  A function that already fits the place of a callback is passed itself, not wrapped in an arrow: `getFlags`, not
  `() => getFlags({})`; an adapter whose fields are all optional gives its options a default, `= {}`. A callback
  handed to a config is typed by the field of that config, `const watchFlags: FeatureFlagsConfig["watchFlags"] =
  (setFlags) => { … }`, not by a type of its own exported for it. (#140)
- A file reads top down: a function or a value it uses is declared above its user, not below it. Two functions that
  reach each other are methods of one object (`firestore.doc`, `firestore.collection`), and code that ends a wait
  is an `AbortController` rather than a callback and a timer that name each other. ESLint
  `@typescript-eslint/no-use-before-define`. (#121)

## Values and statements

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

- A name says what the value means for the user: a status `denied` (no access), not `invalid`; `status` rather than
  `content` for the state a page shows. (#99)

- A subject has one name in the code, the API and the database: when the API names it otherwise, the whole subject
  is renamed (`analytics` → `activity`: the shared schemas, the routes, the store, the Firestore collections, `lib`,
  tasks, stores and the page). Only the text the user sees may keep its own word: the page still says «Analytics».
  (#132)

- A collection is walked by its own methods — `forEach`, `map`, `filter`, `reduce` — not by `for...of` or
  `for...in`; a test over several inputs is `it.each`. ESLint `no-restricted-syntax`. (#26)

- One statement does one thing: a value is assigned on one line and used or exported on the next, not assigned
  inside an expression: (#26)

  ```ts
  globalStore.searchCache ??= new Map<string, CachedSearch>();
  export const searchCache = globalStore.searchCache;
  ```

- A result that can succeed or fail is a flat object with a flag and a nullable field, not a union checked with
  `in`: `{ data: T | null; failed: boolean }`, read as `if (shown.failed)` and `shown?.data ?? []`. (#16)
  - When the caller needs only a value and no case of the failure, the function takes the value to fall back on and
    returns it in place of a failure: `readStoredValue(key, schema, fallback)`, not `{ data, failed }` or `null` that
    every caller turns into the same default. (#113)
- A recommendation, not a rule: a field of a returned object that needs a condition and a transformation — a
  ternary that holds a `map`, an object built inside `&&` — reads better as a small named function above its user,
  with an early return, which the hook only calls: `users: formatUsers(users)`, where `formatUsers` returns `null`
  for no users and the rows otherwise. A short ternary of plain values stays inline. (#126)
- The simplest code that does the job. A rare case that the next load puts right (two presses within a fraction of a
  second) is accepted and written down under `## Decisions`, not handled with machinery of its own: no request
  queue, no store of pending requests. (#41)
- No layer with nothing of its own: no object that only groups functions under one name (`flag.choice` over
  `choiceFlag`), and no general function that the code calls once and exports only for a test (a schema builder
  taking any registry): the code is written for the one case it has, inline in its file. (#89) An adapter that
  only types a generic core by the app's types is not such a layer: typing is its job. It is a typed instantiation
  of the core, not a new function: the adapter `trackEvent` of `lib/activity` is the core `trackEvent` typed by the
  registry of the events, `export const trackEvent: <Name extends ActivityEventName>(name: Name, payload:
  ActivityPayload<Name>) => void = trackAnyEvent`. (#134, its example replaced in #141)
  Nor is code moved out to a file or a function of its own only to prepare a later commit: it moves when a second
  user comes (`queueEvents`, taken out of `trackEvent` for the context of a later step, was rolled back). (#139)
- The state of a module that is not a store lives on `globalThis`, a holder per independent part, not one object
  that joins them: what the app hands in (`featureFlagsConfig`, set by `configureFeatureFlags`) apart from what the
  module keeps itself (`flagsPollingState`). (#127, replacing the one state object of #109) A function of the module
  reads what it needs from its state itself (`getInitWithSession(init)` takes the access token), rather than having it
  passed in by each caller. (#109) A holder is named by what it keeps, so that it reads as data, not as an action:
  `sendingState.busy`, not `sending.busy` (#121); `flagsPollingState.current`, not `flagsPolling.current`, which reads
  as the polling itself. (#128)
- A read never writes, and a write returns nothing: taking the oldest events from the queue is a read and a write,
  `getOldestQueued(count)` and `removeOldestFromQueue(count)`, not one `takeFromQueue` that does both. (#121)

## Imports and files

- `~/` is `src/`. Code of the own folder and own children is imported relatively; anything further through `~/`. (#8)
  Code in a unit's `_logic/` (and its `_tasks/`) imports the files of its own unit relatively too:
  `../../signInBodySchema`, not `~/routes/session/postSession/signInBodySchema`. (#111)
- Imports go in three groups, with no empty line between them: packages first (`hono`, `react`, and the workspace's
  `@tv-shows-explorer/shared`), then `~/`, then relative paths. ESLint `import-x/order`. (#27) Of the relative paths,
  the parents' (`../`) go before the own folder's (`./`). (#121)
- Tests live in `__tests__/` next to the code they test, never beside source files. A test imports the code of the
  folder that holds `__tests__/` relatively (`../useShowsRequest`), anything else through `~/`. (#8)
- No import cycle between files, not even of a type alone: two files that need one type take it from the one that
  needs nothing of the other (`configureApiSession` imports `ApiSessionState`, never the reverse). (#109)
- An `index.ts` re-exports by name what its module gives outside, `export { fetchShow } from "./adapters/fetchShow"`,
  never `export *`: an export made for a neighbour file or for a test stays inside. The one exception is a store and a
  holder of lib shaped like one, whose index re-exports its `reads` and `writes` whole (`stores-and-handlers.md`).
  ESLint `no-restricted-syntax`. (#146)

## Tools

- Familiar, standard tools over clever ones: Prettier and ESLint presets, the browser's View Transitions API
  rather than an animation library for one transition. (#8)
- A new library is chosen as the most modern and simple of the established ones, not the oldest: Hono on web
  standards rather than Express for the server. (#24)
- A tool's config lists every key, even one equal to its default (`"tasks": "_tasks"` in
  `.claude/simple-architecture/config.json`), so the whole setting is read in one place. (#37)
- An env file (`.env`, `.env.production`, …) never goes to git, even when what it holds is public: `.gitignore` keeps
  `.env*` out, an example is `.env.example`, and CI passes the values from repository variables or secrets. (#44)
