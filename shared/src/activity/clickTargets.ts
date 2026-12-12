// Every control whose click is reported (`clicked`), by the name its `data-activity` attribute carries. Marking a
// control is a name here and `getClickTrackingProps` on it.
export const CLICK_TARGETS = [
    // The button that opens the favourites list.
    "favoritesOpener",
] as const;

export type ClickTarget = (typeof CLICK_TARGETS)[number];
