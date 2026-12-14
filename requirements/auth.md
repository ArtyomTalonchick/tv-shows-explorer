# Auth

## Purpose

A visitor gets an account with an email and a password, so their data can belong to them instead of to one browser.
Behaviour 1–8 are the server side, 9–18 the pages and the header of the client. (#61, #62)

A session is a pair of tokens: a short access token that travels with every request, and a long refresh token that
travels only on sign-in and on its exchange for a new pair, so it is harder to steal. (#69)

## Behaviour

1. **Sign up.** `POST /api/users` with `Credentials` (`{ "email": "anna@example.com", "password": "…" }`) makes an
   account and answers `201` with a `SessionResponse`: `{ accessToken, refreshToken, user: { id, email } }`. The
   email and the password must pass the shared rule (`credentialsSchema` in `shared/src/credentials/`): an email by
   Zod's `z.email()`, without its outer spaces, and a password of 8 characters or more. The client checks its form
   by the same schema. (#61, #31) While the `signUp` feature flag is off (`requirements/feature-flags.md`), it makes
   no account and answers `403` «Sign-up is closed», whatever the client shows; sign-in, refresh and the sessions
   already open do not read the flag. (#94)
2. **Sign in.** `POST /api/session` with a `SignInBody` (any email and password, `signInBodySchema` of the server)
   checks the password of the account of that email and answers `200` with a `SessionResponse`. (#61, #75)
3. **Who is signed in.** `GET /api/session` with `Authorization: Bearer <access token>` answers the `User` of the
   token. (#61)
4. **The tokens** are JWTs signed with HS256 and `JWT_SECRET`, with `sub` (the user id), `typ`, `iat` and `exp`:
   - the access token, `typ: "access"`, with the email too, is valid for 1 minute; the client sends it in
     `Authorization: Bearer <token>`, and only it opens the routes; (#61, #69)
   - the refresh token, `typ: "refresh"`, is valid for 30 days; it opens no route and is sent only to get a new
     pair. (#69)

   There is no sign-out request: the client drops its tokens. (#61, #69)
5. **Refresh.** `POST /api/session/refresh` with a `RefreshBody` (`{ "refreshToken": "…" }`) answers `200` with a new
   `SessionResponse`: a new access token, a new refresh token for another 30 days, and the user. (#69)
6. The email is kept and compared normalized: without outer spaces, in lower case. `Anna@Example.com ` signs up and
   signs in as `anna@example.com`. (#61)
7. The password is kept only as a salted `scrypt` hash (`<salt>:<hash>` in hex, a new random salt each time) and is
   checked in constant time. Neither the password nor its hash is ever answered or logged. (#61)
8. The accounts are kept in Firestore, a document per user, `users/{id}`, the id a random UUID; the tests mock the
   store. (#61)
9. **The sign-in page**, `/sign-in`, and **the sign-up page**, `/sign-up`, are a card over the backdrop of the
   start screen, with the logo that leads back to the search and a line that leads to the other page. (#62)
10. **The forms** check their fields before any request, by the shared rule: sign-up a field as it loses focus,
    sign-in on submit. «Enter an email like name@example.com», «The password needs at least 8 characters» on
    sign-up, «Enter your password» on sign-in. While the request is on its way the fields are disabled and the button
    shows a spinner. Signed up or signed in, the user lands on the search. The forms are checked by react-hook-form's
    `zodResolver`; the texts are the client's, not Zod's. (#62, #31)
11. **The header** of the start screen and of the search bar shows a guest «Sign in», which leads to `/sign-in`, and
    a signed-in user the avatar with the first letter of the email; it opens the full email and «Sign out». (#62)
12. **Sign out** drops the session and the user's favourites at once, with no request: the page is a guest's.
    (#62, #63)
13. **After a reload** the user is shown signed in at once, from the session the browser keeps
    (`tv-shows-explorer:session` in `localStorage`), and nothing is refreshed of its own: the favourites, loaded on
    every start, are the first request, and a `401` to them exchanges the refresh token as in 15. A refused token
    (`401`, `400`) signs the user out there, as Sign out does, and the page is a guest's with no toast. (#62, #63, #86)
14. **A signed-in user** who opens `/sign-in` or `/sign-up` is taken to the search. (#62)
15. **A request of the user** answered `401` — the access token has run out — exchanges the refresh token once and
    is sent again with the new access token. A refresh that brings no new token leaves the `401` to the request;
    a refused one signs the user out, as in 13. Requests answered `401` at once share one refresh, and a request
    answered `401` after another one has already brought a new token is sent again with it, with no refresh of its
    own. (#63, #109)
16. **The sign-up form asks for the password twice**: «Confirm password» under «Password». Two passwords that differ
    get «Enter the same password again» under the confirmation, and no request goes; a change of the password checks
    the confirmation again. The confirmation shows its error only once it was left or «Create account» was pressed:
    leaving the password before the confirmation is reached shows nothing under it. (#85) The confirmation is the
    form's alone (`signUpFormSchema` of the page): the request sends only the `Credentials`. (#81)
17. **A move between the search and the sign-in and sign-up pages** is animated: the old page goes at once, the new
    one fades in from slightly below, while the logo and the backdrop stay in place. Between sign-in and sign-up the
    card is one: it changes its height, and its new content fades in as the card nearly reaches it; the old content
    goes at once, so the two texts never lie on top of each other. Back and forward in the browser, the move after a
    sign-in or a sign-up (#82), a browser without view transitions and a user who asks for reduced motion change the
    page at once. (#78)
18. **While sign-up is closed** (the `signUp` flag off, `requirements/feature-flags.md`) the client invites no one to
    make an account: the sign-in page has no «No account yet? Sign up» under the card, a guest's favourites drawer
    shows only «Sign in», and `/sign-up` shows «Sign-up is closed» in place of the form, with «Sign in», which takes
    a show bookmarked as a guest on to the sign-in. Open pages follow the flag with no reload, within one poll of the
    flags. (#97)

## States

| State | What the server answers |
|---|---|
| Signed up | `201` and `{ accessToken, refreshToken, user }` |
| Signed in | `200` and `{ accessToken, refreshToken, user }` |
| A valid access token | `GET /api/session`: `200` and `{ id, email }` |
| A valid refresh token | `POST /api/session/refresh`: `200` and a new `{ accessToken, refreshToken, user }` |
| A body that is not JSON with a string email and password, or sent without `Content-Type: application/json` | `400` with what is wrong in Zod's words, nothing changes |
| Sign-up with an email or a password that breaks the rule | `400`, no account is made |
| Sign-up with an email that already has an account | `409` «This email already has an account» |
| Sign-up while the `signUp` flag is off, whatever the body | `403` «Sign-up is closed», no account is made |
| Sign-up while the flags cannot be read (a stored document that fails the schema) | `500`, no account is made |
| Sign-in with an unknown email or a wrong password | `401` «Wrong email or password», the same for both |
| No token, not `Bearer`, a broken, expired or foreign token, a refresh token | `401` |
| A valid token of an account that is gone | `401` |
| Refresh with a broken, expired or foreign token, an access token, or the token of an account that is gone | `401` |
| Refresh with a body that is not JSON with a string `refreshToken`, or sent without the JSON `Content-Type` | `400` |
| The server has no `JWT_SECRET` | `500` on every sign-up, sign-in, refresh and `GET /api/session` |

| State in the app | What the user sees |
|---|---|
| A guest | «Sign in» in the header |
| Signed in | The avatar with the initial in the header; its menu holds the email and «Sign out» |
| A field breaks the rule | Its error under the field, no request |
| Sign-up with two passwords that differ | «Enter the same password again» under the confirmation, no request |
| Sign-up with a taken email | «This email already has an account. Sign in» under the email, until it changes |
| Sign-in with a wrong email or password | «Wrong email or password.» over the form |
| The form gets no answer | «Couldn’t reach the server. Check your connection and try again.» over the form |
| Sign-up is closed | No «Sign up» on the sign-in page or in a guest's drawer; `/sign-up`: «Sign-up is closed» and «Sign in» |
| A sign-up sent as sign-up closes | «Couldn’t reach the server. …» over the form, then «Sign-up is closed» at the next poll |

## Edge cases

- Fields other than `email` and `password` in the body are ignored; nothing but the four fields of an account
  (`id`, `email`, `passwordHash`, `createdAt`) reaches the database.
- Sign-in does not check the password rule: an account made under an older rule can still sign in.
- Two sign-ups with one email within a fraction of a second can both pass and make two accounts: the check and the
  write are two requests. Accepted as rare (see Decisions).
- A refresh token stays valid for its 30 days after a sign-out on the client, after its exchange for a new pair, and
  after any change of the account: the server keeps no list of tokens and cannot take one back (see Decisions). (#69)
- An active user stays signed in: each refresh gives a refresh token for another 30 days. (#69)
- A refresh with no answer (offline, `5xx`) keeps the user signed in with the old pair: the request that asked for
  it fails as it would with no session problem (the favourites of a reload show their toast with Retry), and the
  next request answered `401` (15) exchanges it. (#62, #63, #86)
- An answer to the refresh that comes after a sign-out or another sign-in is dropped, so it never brings the old
  session back. (#62)
- The secret differs between the local server (`server/.env`) and production (a Firebase secret), so a token made
  locally does not open production.

## Decisions

- Every request the server takes — a body, a query, a path — is checked by Zod schemas, through one
  helper, `withValid` (`server/src/tasks/validation/`); a refused request gets `400` with `{ error }` in Zod's words.
  A JSON body needs `Content-Type: application/json`: without it the body is read as empty. Every answer the client
  takes is read by the shared schema too, and an answer of a wrong shape is an error, as a failed request is. (#31)
- The rule of a valid email and password is runtime code in the shared package, so the client and the server check
  by one rule. The shared package is split into folders by subject, a file per schema; how an email is kept and
  compared (`normalizeEmail`) is the server's alone and lies in `server/src/tasks/users/`. (#61, #73)
- Accounts are keyed by a random id, `users/{id}`, not by the email, the owner's choice: the favourites of #63 go
  under `users/{id}/favorites`. (#61)
- «Email taken» is checked by sign-up before the write (`findByEmail`, then `create`), not by an atomic create:
  two sign-ups with one email within a moment could both pass. Accepted as rare, by the code-style rule of the
  simplest code (#41); no transaction. (#61)
- A closed sign-up is checked by the server on every `POST /api/users`, before the body is read, so a client that
  shows a stale form still makes no account. The check is a middleware, `requireSignUpOpen`, named on the route's
  line of the table, as `requireAdminToken` closes the flag writes. The answer is `{ error }` as every other error
  of the API, with no code of its own: the client tells it by the status, the only `403` of this route. (#94)
- The client closes sign-up by the flag alone, read as every page reads a flag; the server's `403` is only a guard
  and has no state of its own on the client: a sign-up sent in the moment the flag turns off fails as any failed
  request does, and the next poll of the flags, within 3 seconds, shows the closed page. Accepted as rare, by the
  code-style rule of the simplest code (#41). (#97)
- An unknown email and a wrong password give one `401` with one message, so the answer does not tell which emails
  have accounts. The answer time still may: an unknown email skips the `scrypt` check. Accepted; no dummy hash. (#61)
- A pair of tokens: the access token travels with every request, so it lives
  1 minute; the refresh token travels only on sign-in and on refresh, so it is harder to steal, and lives 30 days.
  1 minute is the owner's choice: a refresh a minute costs nothing at this scale. (#69) It stays 1 minute without
  the refresh on start, though the first request after any pause is then answered `401` and sent twice. (#86)
- The session is refreshed only by a request answered `401` (15), not on start as well: the two did not know of each
  other, and a reload sent four requests where two are enough. The favourites load on every start, so their request
  refreshes the session, and extends its 30 days, all the same. A refresh token refused there signs the user out
  with no «Couldn’t load your favourites»: a guest has no favourites to load (`loadFavorites` resolves). (#86) That
  check is the favourites' own, a hotfix: a press on the star still shows «Couldn’t add …» to a user signed out by
  it. One handling of a session that ends during any request, in place of the hotfix, is #105.
- The token and the refresh of a request of the user live in `lib/api`, not in each task: the app gives it
  `configureApiSession({ getAccessToken, refreshSession })` once on start (`connectApiToSession`), and an adapter of
  the user only says `withSession`. The core keeps no token — it reads the one of `sessionStore` at each request, so a
  request right after a sign-in or a sign-out goes with the token of the moment — and its only state is the refresh
  that runs, which the requests answered `401` meanwhile wait for. The refresh is shared, so one request that is
  cancelled does not cancel it. Rejected: a token kept in `lib/api` in step with the store by a listener — two places
  for one token. (#109)
- Nothing of the tokens is stored on the server, and no cookie holds them: the client keeps both, the simplest
  scheme. Its cost: a stolen refresh token works for its 30 days, a sign-out cannot revoke it, and it is not
  one-time — a one-time token needs the server to remember that it was used. A refresh cookie (`__session`, the only
  cookie Firebase Hosting passes on to the function) or revocable tokens kept as hashes in Firestore are #70. (#69)
- The kind of a token is its `typ` claim, under the one `JWT_SECRET`, not a secret per kind: `verifyToken` takes a
  token only of the kind asked for. (#69)
- The token secret is `JWT_SECRET`: a Firebase secret bound to the function in production
  (`firebase functions:secrets:set JWT_SECRET` before the deploy), `server/.env` locally. It is not checked on the
  server's start, unlike the Google credentials (`checkGoogleCredentials`): a missing secret fails the auth
  requests with `500`, and the rest of the API still works. (#61)
- A body is read as text and checked by hand (`parseCredentials`), as the favorites body is, not with a schema
  library: shared schemas are #31. (#61)
- Sign out drops the favourites with the session: they belong to the user, not to the browser. (#62, #63)
- The email is not verified: the app sends no mail, so it needs no mail service and no second step after sign-up.
  An email with a typo makes an account all the same, and anyone can sign up with an email that is not theirs. (#61)
- There is no password reset, as it needs a mail to the email: a lost password means a new account, and the
  favourites of the old one stay behind it. (#61)
- The forms are built on react-hook-form: the touched state, the errors and the submit state of a form are its
  job, not hand-written state. (#62)
- The token check is the project's own middleware on `verify` of `hono/jwt`, not Hono's `jwt()` middleware: that
  one answers a failure as plain text, and every other error of the API is JSON `{ error }`. (#61)
- The sign-up form asks for the password twice, so a typo does not lock the user out of the new account: there is
  no password reset to put it right. The two are compared only once both pass the password rule, so a short
  password shows one error, its own. The server takes no confirmation: it is a check of the typing, not of the
  account. (#81)
- A page change is animated by React's `<ViewTransition>`: the router's own `viewTransition` and
  `useViewTransitionState` are deprecated. React does not animate a back or forward of the browser, and that is
  accepted. A named element inside the pages (the backdrop, the card) is drawn above the page's picture, so the
  page's group is raised above the backdrop and the card's groups above the page. (#78)
- Each page lies in a boundary of its own, `App/PageTransition`, named in the table of the routes: a change of the
  page replaces the boundary and animates (`enter` and `exit`), a change of the address inside the page keeps it
  and does not (a user chosen on the analytics page). One boundary around all the pages (#78) animated both, as the
  router changes any address in a React transition. A page with no boundary does not animate. Not chosen: a
  `<Route>` of our own, which `<Routes>` refuses; a click handler on each link inside a page that marks its change
  by a transition type, to be remembered on every such link; a key by the route in one place, which only a data
  router gives (`useMatches`). (#133)
