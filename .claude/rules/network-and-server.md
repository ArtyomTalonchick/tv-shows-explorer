# Network and server

The owner's preferences for tasks and requests, the schemas of what crosses the network, the shared package and the
server's routes. How the preferences are collected: `code-style.md`.

## Tasks and requests

- Cancelling a request, dropping a late answer and Retry live in the task that makes the request
  (`tasks/search/loadShows`): Retry calls the task again. The transport (`fetch`, the non-2xx check, `json()`) is
  `fetchJson` of the shared package (`shared/src/http/`), one for both apps; on the client only `lib/api` calls it,
  and a task calls `lib/api`. (#16, #30, #35, #42, #73, #104)
- A request sends the value always (`PUT` with `{ addedAt }`, the old one or now), rather than branching on whether
  there is one to send. (#56)
- A request of the app's server is an adapter of `lib/api`, one per endpoint, named as the server's route folder
  (`getShows`, `putFavoritesById`); a task calls it and builds no URL. Every adapter takes one object: the fields of
  its endpoint, flat, next to `ApiOptions` (`signal`) — `getShows({ query, genre, page, signal })`,
  `putFavoritesById({ id, addedAt })` — so the options have one name in every adapter and a new field changes no
  caller. The body is built from the fields by name, never spread from the object. (#104) The query of the address
  is built by `requestApi` too: an adapter hands it the fields by name, `query: { before }`, and builds no `?…` of
  its own; a field with `null` is left out. (#131) A request of the user says
  `withSession` to `requestApi`, and `lib/api` sends the token and refreshes it on a `401` itself: no task passes a
  token. (#109)
- An adapter is the request alone: it sends and answers, with no logic over the answer (`postSessionRefresh` rejects
  on a refused token as on any failure). What a refused refresh means is told by `lib/api` itself: an adapter of its own
  (`refreshRequestHandler`), through which the task `refreshSession` sends the request, answers `null` for a 401 or
  400, so neither the request's adapter nor the task checks status codes; the core knows no endpoint's answer. (#109,
  #114)
- A server's check of a state the client also reads (a closed sign-up, by a flag) is only a guard: the client follows
  the state itself, and the guard's answer gets no handling of its own (no `"closed"` result for the `403`); a
  request sent in the moment the state changes fails as any request does, and the next read of the state puts the
  page right. (#97)
- The condition on the app's data for calling a task lives in the task (`setFlag` refuses a second save of a flag
  that is being saved); the Presenter keeps only what it shows (`isChanged`, which turns Save on). (#99)
- The app's tasks folder is grouped by subject, a subject inside a wider one where it belongs to it:
  `tasks/session/startSession`, `tasks/session/jwt/verifyToken`, not `tasks/jwt/` next to `tasks/startSession`. (#69)

## Schemas

- Data that crosses the network is checked by a Zod schema on both sides. (#31)
  - The server checks a request by `withValid({ json | query | param: schema }, handler)`, not a `zValidator`
    repeated in each route.
  - The client reads an answer by `fetchJson(url, schema)`, where the schema is always given, with no default, so a
    forgotten one is a type error.
  - A form is checked by `zodResolver` with the same schema, and its texts stay on the client.
- A schema lies in `shared/` when both apps need it or the type it gives; one only the server uses, with no type the
  client needs (the path of a favorite, `favoriteParamsSchema`), lies on the server. (#73)
- A schema is not a constant: it lies in the folder of its subject (`lib/tvmaze/adapters/tvmazeShowSchema.ts`), not in
  a constants file, and not in a root `schemas/` folder. (#31) Its file is named as the schema it holds, in `shared/`
  as in the apps: `shows/showSchema.ts` holds `showSchema`, not `shows/show.ts`. (#75)

## Shared package

- Everything the client and the server share lives in `shared/`, in a folder per subject (`credentials/`,
  `favorites/`, `session/`, `shows/`), one thing per file; `shared/src/index.ts` re-exports them. Not a flat heap of
  files in `src/`. (#61)
  - The index re-exports by name what the apps take from each subject file: `export { showSchema, type Show } from
    "./shows/showSchema"`, never `export *`. A schema that only builds another one inside `shared/` (`userSchema` in
    `sessionResponseSchema`) stays inside, and only its type leaves: `export type { User }`. (#31, #146)
  - A subject with parts that only it uses has an `index.ts` of its own, which re-exports by name what is used
    outside it; the root index names the same things from it: `export { featureFlags, … } from "./featureFlags"`. A
    part — the kinds of a flag in `featureFlags/flag/` — stays inside until something outside needs it. (#89, #146)
  - A pattern several schemas repeat is one schema in `shared/src/primitives/` (`wholeNumberTextSchema.ts`), a
    folder named by what it is, not by a subject such as `url/`. (#31)
  - A value both apps use — a constant, not only a schema — lies in `shared/` once, in the folder of its subject, and
    each app imports it, rather than a copy in each: `MAX_ACTIVITY_BATCH`, in
    `shared/src/activity/activityBatchSchema.ts`, by which the server checks a batch and the client cuts its queue.
    (#126; its first example, `ANONYMOUS_ID`, went with #130)

## Server routes

- A route handler is a folder named by its method and path (`getFavorites`, `putFavoritesById`); the path itself is
  written only in the table of its level (`favorites.ts`). (#27)
- A path of the API holds no word that the filter lists of ad blockers match (`analytics`, `track`, `collect`,
  `beacon`…): a blocked request fails in the browser before it reaches the server, silently. A new path is checked
  against EasyList, EasyPrivacy, the uBlock filters and AdGuard. (#132)
- A route sets no cache header of its own (`Cache-Control: no-store` on one route): no route of the API is cached,
  and a route that clients poll is no exception. Caching, if it ever comes, is a task of its own that goes over
  every route. (#91)
- A Hono route table puts each call on its own line, under `// prettier-ignore`, so adding a route changes one
  line. (#27)
- What the server does around every request is a plain Hono middleware, not a wrapper of `fetch`, and it holds its
  own setting as constants rather than taking it from the caller: `delayAnswers` waits a random 100–250 ms. What only
  the local run needs is mounted by the local start around the app (`new Hono().use(delayAnswers).route("/",
  createApp())` in `index.ts`), not a flag or an option of `createApp`. (#84)
