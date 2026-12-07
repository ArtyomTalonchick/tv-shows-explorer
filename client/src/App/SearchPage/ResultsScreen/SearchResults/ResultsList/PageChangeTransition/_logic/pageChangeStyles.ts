import { keyframes } from "@emotion/react";
import type { CSSObject } from "@emotion/react";
import { viewTransitionTypeSelector } from "~/lib/viewTransition";
import { system } from "~/ui-kit/theme/system";
import { CARD_SKELETONS_ID, RESULTS_GRID_ID } from "~/App/SearchPage/ResultsScreen/SearchResults/constants";

// Every card of another page is new, so the grid slides as a whole. The old page goes at once, with the rest of the
// results (ui-kit/theme), and the new one slides in from `offset`, so the two never lie on top of each other.
export const pageChangeStyles = (type: string, offset: string): CSSObject => {
    return {
        [viewTransitionTypeSelector(type)]: {
            // The card skeletons of a late page stand for the grid: they slide in as the new page, and the cards slide in
            // over them once they come.
            [`& #${RESULTS_GRID_ID}, & #${CARD_SKELETONS_ID}`]: {
                viewTransitionName: "results-grid",
            },
            // Nothing moves to a new place: the grid takes its new place and height at once, as the rest of the results
            // does, so a page of fewer rows does not fly in from where a scroll to it left it. And the transition, which
            // keeps the page from taking clicks while it runs, lasts only as long as the slide.
            "&::view-transition-group(*)": {
                animation: "none",
            },
            "&::view-transition-new(results-grid)": {
                animationName: keyframes({ from: { opacity: 0, transform: `translateX(${offset})` } }),
                animationDuration: system.token.var("durations.fast"),
                animationTimingFunction: system.token.var("easings.standard"),
            },
            // The theme's own reduced-motion rule loses to this: it is more specific, and outside its layer. So it is
            // turned off here, by the same selector.
            "@media (prefers-reduced-motion: reduce)": {
                "&::view-transition-new(results-grid)": {
                    animation: "none",
                },
            },
        },
    };
};
