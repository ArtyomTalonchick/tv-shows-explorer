# Changelog

All notable changes to TV Shows Explorer are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## Unreleased

## 0.5.2 — 2026-12-15

- Internal changes only; nothing changes for the user.

## 0.5.1 — 2026-12-14

- The analytics now see the presses of the favourites button and of «Sign out».
- The analytics show a change of the page or of a flag as an event of its own, instead of the opened page and the
  flags on every event.
- The analytics tell the guests apart: a row «Visitor 9f3a» for each browser that visits unsigned, with its own
  history, rather than one row for all the anonymous visitors.
- The analytics see the search by its controls and by what it shows: the presses of the field, of clearing, of the
  genres, the pages and Retry, the results shown and the errors, instead of the opening, the typed query and the
  answer of a search.
- The analytics see the presses of the bookmark — which show, on a card or in the list, added or removed — and a
  show that failed to be added or removed.
- The analytics see the presses of «Sign in» and «Create account», and the errors these forms show.
- The Analytics page shows every event as a short row, with what it tells, and loads the earlier events of a history
  as it is scrolled to its end, down to the line where the history starts.
- The analytics see a user coming back to the tab after more than a minute away, and the favourites that failed to
  load on start.
- Choosing a user on the Analytics page, or going back to all users, no longer fades the whole page in: only the
  history changes.
- The admin pages keep what they have loaded: coming back to Feature flags or Analytics shows it at once, with no
  skeleton, and a history opened before shows at once too. Choosing another user keeps the history shown, dimmed,
  until the new one comes, instead of a flashing skeleton.

## 0.5.0 — 2026-12-11

- The admin area has an Analytics page: the users with activity, the anonymous visitors apart, and the history of
  the chosen one by day and by session, an event per line in plain words.
- The flags admin page opened by a wrong link now asks for the admin link, with the admin token, rather than the
  flags link.
- A flag no longer changes by a link opened in the address bar: only on the flags admin page.

## 0.5.0-plugin — 2026-12-09

- Internal changes only; nothing changes for the user.

## 0.4.1 — 2026-12-07

- Internal changes only; nothing changes for the user.

## 0.4.0 — 2026-12-07

- The search results have a second design, the wide backdrop card: the poster blurred as the background, the rating,
  the name, the years and the genres beside the sharp poster, four shows a page. The owner picks it with the
  `showCard` flag, and open pages switch to it with no reload.
- The owner can close the sign-up with the `signUp` flag: while it is off, the server makes no new accounts. Sign-in
  works as before.
- While the sign-up is closed, the app no longer offers it: no «Sign up» on the sign-in page or in a guest's
  favourites, and the sign-up page says «Sign-up is closed» with the way to sign in. Open pages follow the flag with
  no reload.
- The owner can put a notice to everyone above every page with the `announcement` flag: a banner with its text, which
  open pages show, change and take down with no reload.
- The owner changes the feature flags on an admin page, `/admin/flags`, opened by a link with the flags token: a
  control per flag, its live value, and «Reset to default».
- A page opened again starts from the flags as they last were: the banner shows at once, and «Sign up» no longer
  shows and goes while the sign-up is closed.

## 0.3.3 — 2026-12-01

- On the sign-up page, the password confirmation shows no error before the user reaches it.
- A reload sends fewer requests: the session is refreshed only when a request needs it. A user whose session has
  run out comes back as a guest with no «Couldn’t load your favourites».
- The results no longer dim while a genre, a page or a new query loads, so they do not flicker when the answer
  comes; they still cannot be pressed until then.
- On a genre change a card that leaves fades out instead of staying under the new one until the end.
- The start screen fades out upwards on the way to the results also after a visit to the sign-in page.
- Every change of the results is animated: the cards and genre chips found by both the old and the new query move to
  their new places and the rest fade, and the skeletons, «Nothing found» and the error come and go smoothly. A change
  never cuts the one before it.
- A slow answer now shows that the results are loading: skeletons replace them for a new query, and only the cards
  turn into skeletons for another genre or page. A fast answer still comes with no skeletons.

## 0.3.2 — 2026-11-28

- On a genre change the show cards move to their new places: a card that leaves fades out, a new one fades in.
- On a page change the show cards slide in by the direction: the next page from the right, the previous one from
  the left.
- The sign-up page asks for the password twice and sends nothing while the two differ.
- A move between the search and the sign-in and sign-up pages is animated; between sign-in and sign-up the card
  changes its height smoothly.
- The scrollbar fits the dark theme, and the header no longer shifts to the left when the results bring it in.

## 0.3.1 — 2026-11-27

- The email of a sign-up is checked more strictly: a few addresses the old check took, such as `anna@example.c`,
  are refused now. A server answer the app does not expect shows as an error instead of breaking the page.
- The app wakes its server as soon as it opens, so the first search after a pause answers sooner.
- The logo on the sign-in and sign-up pages is no longer underlined on hover, as in the search header.

## 0.3.0 — 2026-11-25

- The app moves to https://tv-shows-explorer.web.app, with its server on the same domain; any address of the app
  opens it directly.
- The sign-in and sign-up pages have their own addresses, `/sign-in` and `/sign-up`; an unknown address leads to
  the search.
- Accounts: sign up and sign in with an email and a password. The header shows the signed-in user, with a menu to
  sign out, or «Sign in» for a guest; a reload keeps the user signed in.
- Favourites belong to the signed-in user: the same list on every device and after signing in again. A guest has
  none, and signing out empties the list. The favourites kept by a browser before are not moved.
- A guest's bookmark and favourites ask to sign in: the bookmark shows a toast with «Sign in», and the favourites
  drawer leads to signing in or up. A guest's favourites button has no counter.
- A show removed inside the favourites list keeps its row, dimmed and marked «Removed», until the list opens again;
  its bookmark puts it back in its old place. The toast of a removed favourite no longer offers Undo: the bookmark
  is pressed again.
- A show a guest bookmarked is added to their favourites once they sign in or sign up from its toast's «Sign in»,
  with no second press.

## 0.2.2 — 2026-11-21

- Internal changes only; nothing changes for the user.

## 0.2.1 — 2026-11-20

- Adding or removing a favourite shows at once — the bookmark, the counter and the list — without waiting for the
  server; if the server fails, the change is undone and a toast says so. A bookmark can be pressed again right away.
- Another genre or page that fails to load keeps the shown results, with their genre and page, and says so in a
  toast, instead of the error screen.

## 0.2.0 — 2026-11-18

- The site works through its own server, hosted on Firebase; it no longer calls TVmaze directly.
- Favourites: a bookmark on every show card adds the show to your favourites or removes it, and a toast says so —
  with Undo after a removal. The Favourites button on both screens shows how many there are and opens their list.
  The list is kept on the server for this browser, in a database, so it survives a restart of the server.
- While the next results load — a new query, another genre or another page — the shown ones dim and cannot be
  pressed; the chosen genre or page is marked at once. The search field no longer shows a spinner.
- A search repeated within 5 minutes — with any genre or page — is answered from the server's cache, without
  asking TVmaze again.
- In the app installed on an iPhone, the first tap on the search field opens the keyboard; it no longer takes a
  second tap on the results screen.

## 0.1.1 — 2026-11-10

- Editing the query no longer resets the genre and the page: the shown results stay on screen until the
  next query answers, with a spinner in the field meanwhile.
- Emptying the field and typing the same query back quickly no longer leaves the results loading for good.
- Focusing the search field on the start screen opens the results screen at once; clearing the field keeps you
  there with the field focused, and the logo takes you back to the start screen.

## 0.1.0 — 2026-11-09

- Search TV shows by name: results appear as you type, with loading, no-results and error states and Retry.
- Results are show cards with the poster, rating, years and genres, three per page with pagination; a card
  opens the show on TVmaze.
- Filter the results by genre: chips with the genres of the found shows and their counts; «All» or a second click
  on the chip shows all the results again.
- The app has its own icon and can be installed on a phone or a desktop.

## 0.0.0 — 2026-11-09
