# Genre filter

## Purpose

The user narrows the found shows to one genre, so a long result list can be looked through by what the user is in
the mood for.

## Behaviour

1. When the search has results, a row of chips sits between the heading and the cards: «All» first, then each
   genre of the current results. Each chip shows its number of shows («Drama 5»); «All» shows the number of all
   results.
2. The genres are sorted by their number of shows, the most common first; genres with the same number are in
   alphabetical order.
3. A click on a genre chip keeps only the shows of that genre. The chip is filled with the accent colour, and the
   count in the heading reads «5 of 10 shows · Drama».
4. One genre is selected at a time: a click on another genre switches to it.
5. «All» resets the filter, and so does a click on the selected chip; «All» is filled while no genre is selected.
   The pressed chip is filled at once; the shows of the genre, the count and the pages come with the server’s answer,
   and until then the shown results stay, not pressable, and their cards turn into card skeletons once the answer
   is late (see `search.md`). If they fail to load, the
   shown results stay and their chip and page are marked again, and a toast says «Couldn’t change the genre»; the
   error state is not shown. (#41)
6. When the shows of the genre come, the cards move to their new places: a card that stays slides there, a card
   that leaves fades out, and a new one fades in once the others have moved. With reduced motion the cards change
   at once. (#77)
   On the answer of a new query the chips of the genres found by both move to their new places in the same way,
   matched by their genre, and the others fade out and in. (#106)
7. The pagination works on the filtered shows («Shows 4–5 of 5»). A change of the filter opens page 1.
8. A new search resets the filter to «All».

## States

| State | What the user sees |
|---|---|
| Loading | Five chip skeletons above the card skeletons |
| A genre asked, no answer yet | The asked chip filled; the shown results not pressable |
| A genre asked, the answer late | The heading and the chips stay, the asked chip filled; card skeletons in place of the cards (#107) |
| A genre failed to load | The shown results and their chip again; «Couldn’t change the genre» in a toast (#41) |
| Results, no genre selected | The chips with «All» filled; all the shows |
| A genre selected | That chip filled; its shows; «N of M shows · Genre» in the heading |
| No results, error | No chips |

## Layout

- From the md breakpoint (768 px): the chips wrap onto as many lines as they need.
- Below it: one row that scrolls sideways, from edge to edge of the screen, with no scrollbar.
- The chip skeletons of the loading state are as tall as the chips, so the cards below do not jump when the chips
  replace them. (#13)

## Edge cases

- No show of the results has a genre: the chip row is hidden.
- A show without genres is seen only under «All».
- A show of several genres is counted once under each of them.

## Decisions

- One genre at a time. (#10)
- The filter is reset both by «All» and by a click on the selected chip; the chips are toggle buttons
  (`aria-pressed`). (#10)
- Chips are sorted by their number of shows, then alphabetically, and show their counts, as in the v0.1 mockup.
  (#10)
- With no genres in the results the chip row is hidden. (#10)
- The filter works on the server: the client sends the genre with the query, and the server answers the shows of
  the genre with the genres and counts of all the found shows. The genre is kept together with the query it was
  chosen for and dropped when the query changes, so a new search shows all its shows, and typing the old query
  back does not bring the genre back. (#10, #25)
- The chosen chip is filled at once; the content follows the answer. (#25)
- A genre that fails to load brings back the genre and the page of the results on screen, not the error state: the
  shown results are still right for their genre. The toast does not name the genre: a press on the selected chip
  asks for «All», and only the task knows which one was asked. (#41)
- The cards of a genre change move by the view transition of every change of the results (`results-change`, see
  `search.md`), started by the genre chips around the store change of the answer; each card is named by its element (`match-element`), so no name is
  built per show. A card fades in after the moving ones (150 ms, then 150 ms), so it does not land on a card still on
  its way; the cards move in 150 ms. A task does not start the transition: `loadShows` takes a `present` callback of
  the UI side and runs its store change through it. (#77, #106)
- The fades of the cards are the theme's `fade-in` and `fade-out` keyframes, not Emotion's `keyframes`: a `<Global>`
  of Emotion skips all its keyframes when the last of them is on the page already, and the same `from { opacity: 0 }`
  is, so a leaving card stayed on screen until the transition ended and then went at once. (#84)
- The page takes no clicks while a view transition runs, so a transition is as short as its animation: only what
  changes is animated, and the rest of the page, the header with its logo and field included, stays in place with
  none. The header is named and raised by the scenario itself, so the cards pass under it on a phone. (#79)
