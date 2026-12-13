// Every control whose click is reported (`clicked`), by the name its `data-activity` attribute carries. Marking a
// control is a name here and `getClickTrackingProps` on it.
export const CLICK_TARGETS = [
    // The button that opens the favourites list.
    "favoritesOpener",
    // «Sign out» in the user's menu.
    "signOut",
    // The search field of the start screen, which opens the results screen. Not marked: it is gone before the
    // browser's click comes, so the handler that opens the results tracks the click itself.
    "searchField",
    // A control that empties the search, by `place`: the × of the field, or «Clear search» when nothing was found.
    "searchClear",
    // A genre chip above the results, «All» among them, by the `genre` it shows.
    "genreChip",
] as const;

export type ClickTarget = (typeof CLICK_TARGETS)[number];
