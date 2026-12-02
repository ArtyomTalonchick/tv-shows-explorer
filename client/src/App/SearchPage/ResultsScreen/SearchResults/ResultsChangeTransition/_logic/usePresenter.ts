import type { CSSObject, GlobalProps } from "@emotion/react";
import { viewTransitionTypeSelector } from "~/lib/screen/viewTransitionTypeSelector";
import { system } from "~/ui-kit/theme/system";
import {
    CARD_SKELETONS_ID,
    GENRE_FILTER_ID,
    RESULTS_GRID_ID,
    RESULTS_STATE_ID,
} from "~/App/SearchPage/ResultsScreen/SearchResults/constants";
import { RESULTS_CHANGE_TRANSITION } from "~/App/SearchPage/constants";

// The fades are the theme's keyframes, not Emotion's `keyframes`: a `<Global>` skips all its keyframes when the last
// one is on the page already, and `from { opacity: 0 }` is, by `AuthCardTransition`, so a leaving part stayed until
// the end.
const fade = {
    animationDuration: system.token.var("durations.fast"),
    animationTimingFunction: system.token.var("easings.standard"),
} satisfies CSSObject;

// Each part is named by its element, so a card is matched to itself by the show it holds, and a chip by its genre:
// both are keyed by it. The card skeletons and each state below the results (loading, «Nothing found», the error)
// are one part: they only come and go.
const PARTS = [
    `& #${RESULTS_GRID_ID} > li`,
    `& #${GENRE_FILTER_ID} > *`,
    `& #${CARD_SKELETONS_ID}`,
    `& #${RESULTS_STATE_ID} > *`,
];

// A part on screen before and after the change moves to its new place. One that leaves fades out first; one that comes
// fades in once the others have moved, so it does not land on a part still on its way.
const styles = {
    [viewTransitionTypeSelector(RESULTS_CHANGE_TRANSITION)]: {
        [PARTS.join(", ")]: {
            viewTransitionName: "match-element",
            viewTransitionClass: "results-part",
        },
        // Only the parts move. The page stays in place with no animation of its own (the header, by
        // `SearchBarOnTopTransition`), so the transition, which keeps the page from taking clicks while it
        // runs, lasts only as long as the parts do.
        "&::view-transition-group(root)": {
            animation: "none",
        },
        "&::view-transition-group(.results-part)": {
            animationDuration: system.token.var("durations.fast"),
        },
        "&::view-transition-old(.results-part):only-child": {
            ...fade,
            animationName: "fade-out",
            animationFillMode: "forwards",
            opacity: 1,
        },
        "&::view-transition-new(.results-part):only-child": {
            ...fade,
            animationName: "fade-in",
            // As long as the others move.
            animationDelay: system.token.var("durations.fast"),
            animationFillMode: "backwards",
        },
        // The theme's own reduced-motion rule loses to these: they are more specific, and outside its layer.
        // So they are turned off here, by the same selectors.
        "@media (prefers-reduced-motion: reduce)": {
            "&::view-transition-group(.results-part), &::view-transition-old(.results-part):only-child, &::view-transition-new(.results-part):only-child":
                {
                    animation: "none",
                },
        },
    },
} satisfies CSSObject;

// The styles are built once: they depend on nothing of the render.
export const usePresenter = (): GlobalProps => {
    return { styles };
};
