# Results list

## Purpose

The shows TVmaze finds are shown as cards, three per page, so the user can look through them a page at a time.

## Behaviour

1. When the search has results, the results area shows the cards of page 1 below the heading and the count.
2. A card shows the poster with the rating on it, the show's name, and one line of details: the years and the
   genres («2017–2020 · Drama, Science-Fiction»).
3. A click on a card opens the show's page on TVmaze in a new tab.
4. Below the cards, the pagination shows ‹, a button per page and ›, and the line «Shows 1–3 of 9». The current
   page is filled. A click on a page button, ‹ or › shows that page.
5. When the user switches the page and the start of the cards is above the screen (the pagination is at the
   bottom of a long page on mobile), the page scrolls to the top, so the new cards are seen from the first one.
   The scroll is smooth, or instant with reduced motion.
6. A page is asked from the server; the shown cards stay, not pressable, until its answer, and turn into card
   skeletons once the answer is late, the pages below staying (see `search.md`, #107). A page that
   fails to load keeps the shown cards and marks their page again, and a toast says so. (#41)
7. The answer of another page slides the grid in by the direction of the move: the next page (or any later one)
   comes in from the right, the previous one (or any earlier one) from the left. The shown cards and the rest of the
   results change at once; the cards slide under the header. With reduced motion, or in a browser without view
   transitions, the cards change at once. (#79)
   The card skeletons of a late page slide in the same way, and the cards slide in over them. (#106)
8. A new search result opens page 1, and so does a change of the genre filter: the list shows the shows of the
   selected genre (see `genre-filter.md`).

## States

| State | What the user sees |
|---|---|
| One page (1–3 shows) | The cards, no pagination |
| Several pages | The cards of the current page and the pagination |
| First page | ‹ is turned off |
| Last page | › is turned off; the last page may hold fewer than three cards |

The loading, no-results and error states belong to the search: see `search.md`.

## Layout

- From the md breakpoint (768 px): three cards in a row, the poster above the name.
- Below it: one card per row, a small poster on the left and the name and details beside it.
- The card skeletons of the loading state keep the same layout as the cards, so the cards replace them without a
  jump. (#13)

## Edge cases

- No poster: a placeholder with a film icon and «No poster» in its place.
- No rating: no badge on the poster.
- The years: «2008–2019»; «2019» when a show began and ended in one year; «2022–» while it still runs; left out
  when the premiere date is unknown. No genres: only the years. Neither: an empty line.
- A whole rating keeps its decimal: «★ 8.0».
- A page holding one show reads «Shows 10 of 10».
- Two shows with the same name (TVmaze has two «Dark Matter») are two cards.

## Decisions

- Paging is done on the server: the client sends the page, and the server answers three shows of it with the totals
  the pagination needs; a page past the last one gives the last. The page button is marked at once; the cards come
  with the answer and, until then, the shown ones stay, not pressable, or card skeletons once the answer is late
  (see `search.md`). (#9, #25, #107)
- Every page gets a button; the «…» gap of the design library is not used, as 10 results make at most 4 pages. (#9)
- A card links to the show's page on TVmaze, in a new tab, until the app has a show page of its own. (#9)
- Switching the page scrolls to the top when the start of the cards is above the screen. (#9)
- The page is kept together with the list it belongs to, so a new list (a new search, another genre)
  opens page 1. (#9, #10)
- On a page change the grid slides as a whole, not card by card as on a genre change: every card of another page
  is new. The direction is taken from the page on screen at the press, not from one asked and still loading. The
  slide takes 150 ms and nothing else moves: the page takes no clicks while a view transition runs. (#79)
