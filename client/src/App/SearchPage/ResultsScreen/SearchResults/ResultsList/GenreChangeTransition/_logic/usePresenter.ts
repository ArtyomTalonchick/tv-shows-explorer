import type { CSSObject, GlobalProps } from "@emotion/react";
import { viewTransitionTypeSelector } from "~/lib/screen/viewTransitionTypeSelector";
import { system } from "~/lib/theme/system";
import { GENRE_CHANGE_TRANSITION } from "~/App/SearchPage/ResultsScreen/SearchResults/constants";
import { RESULTS_GRID_ID } from "~/App/SearchPage/ResultsScreen/SearchResults/ResultsList/constants";

// A card on screen before and after the change moves to its new place. One that leaves fades out first; one that
// comes fades in once the others have moved, so it does not land on a card still on its way. The fades are the
// theme's keyframes, not Emotion's `keyframes`: a `<Global>` skips all its keyframes when the last one is on the page
// already, and `from { opacity: 0 }` is, by `AuthCardTransition`, so a leaving card stayed until the end.

const fade = {
    animationDuration: system.token.var("durations.fast"),
    animationTimingFunction: system.token.var("easings.standard"),
} satisfies CSSObject;

const genreChangeStyles = {
    [viewTransitionTypeSelector(GENRE_CHANGE_TRANSITION)]: {
        // Each card is named by its element, so a card is matched to itself by the show it holds.
        [`& #${RESULTS_GRID_ID} > li`]: {
            viewTransitionName: "match-element",
            viewTransitionClass: "show-card",
        },
        // Only the cards move. The page stays in place with no animation of its own (the header, by
        // `SearchBarOnTopTransition`), so the transition, which keeps the page from taking clicks while it runs, lasts
        // only as long as the cards do.
        "&::view-transition-group(root)": {
            animation: "none",
        },
        "&::view-transition-group(.show-card)": {
            animationDuration: system.token.var("durations.fast"),
        },
        "&::view-transition-old(.show-card):only-child": {
            ...fade,
            animationName: "fade-out",
            animationFillMode: "forwards",
            opacity: 1,
        },
        "&::view-transition-new(.show-card):only-child": {
            ...fade,
            animationName: "fade-in",
            // As long as the others move.
            animationDelay: system.token.var("durations.fast"),
            animationFillMode: "backwards",
        },
        // The theme's own reduced-motion rule loses to these: they are more specific, and outside its layer. So
        // they are turned off here, by the same selectors.
        "@media (prefers-reduced-motion: reduce)": {
            "&::view-transition-group(.show-card), &::view-transition-old(.show-card):only-child, &::view-transition-new(.show-card):only-child":
                {
                    animation: "none",
                },
        },
    },
} satisfies CSSObject;

// The styles are built once: they depend on nothing of the render.
export const usePresenter = (): GlobalProps => {
    return { styles: genreChangeStyles };
};
