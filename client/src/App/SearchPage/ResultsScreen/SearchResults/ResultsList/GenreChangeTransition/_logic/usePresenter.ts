import { keyframes } from "@emotion/react";
import type { CSSObject, GlobalProps } from "@emotion/react";
import { viewTransitionTypeSelector } from "~/lib/screen/viewTransitionTypeSelector";
import { system } from "~/lib/theme/system";
import { SEARCH_BAR_ID } from "~/App/SearchPage/ResultsScreen/constants";
import { GENRE_CHANGE_TRANSITION } from "~/App/SearchPage/ResultsScreen/SearchResults/constants";
import { RESULTS_GRID_ID } from "~/App/SearchPage/ResultsScreen/SearchResults/ResultsList/constants";

// A card on screen before and after the change moves to its new place. One that leaves fades out first; one that
// comes fades in once the others have moved, so it does not land on a card still on its way.
const fadeOut = keyframes({ to: { opacity: 0 } });
const fadeIn = keyframes({ from: { opacity: 0 } });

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
        // The cards pass under the header, as on a scroll: it is named and raised with its own named logo and field.
        [`& #${SEARCH_BAR_ID}`]: {
            viewTransitionName: SEARCH_BAR_ID,
        },
        [`&::view-transition-group(${SEARCH_BAR_ID}), &::view-transition-group(logo), &::view-transition-group(search-field)`]:
            {
                zIndex: 1,
            },
        // Only the cards move. The rest stays in place with no animation of its own, so the transition, which keeps
        // the page from taking clicks while it runs, lasts only as long as the cards do.
        [`&::view-transition-group(root), &::view-transition-group(${SEARCH_BAR_ID}), &::view-transition-group(logo), &::view-transition-group(search-field)`]:
            {
                animation: "none",
            },
        "&::view-transition-group(.show-card)": {
            animationDuration: system.token.var("durations.fast"),
        },
        "&::view-transition-old(.show-card):only-child": {
            ...fade,
            animationName: fadeOut,
            animationFillMode: "forwards",
            opacity: 1,
        },
        "&::view-transition-new(.show-card):only-child": {
            ...fade,
            animationName: fadeIn,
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
