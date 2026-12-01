// The invisible field that holds the focus while the hero gives way to the results screen.
export const FOCUS_KEEPER_ID = "focus-keeper";

// The search field: one is on screen at a time. «Clear search» of the empty results gives it the focus back by it.
export const SEARCH_FIELD_ID = "search-field";

// The view transition type of the swap of the start hero and the results screen: its styles are in `Transition`.
export const SCREEN_SWAP_TRANSITION = "screen-swap";

// The view transition type of a change of the results area — a new query, its answer, a genre, Retry: the field, the
// genre chips and Retry start it, and the parts of the results move by the styles of `SearchResults/ResultsChangeTransition`.
export const RESULTS_CHANGE_TRANSITION = "results-change";
