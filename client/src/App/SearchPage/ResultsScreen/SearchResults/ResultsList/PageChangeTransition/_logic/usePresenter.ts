import { keyframes } from "@emotion/react";
import type { CSSObject, GlobalProps } from "@emotion/react";
import { viewTransitionTypeSelector } from "~/lib/screen/viewTransitionTypeSelector";
import { system } from "~/ui-kit/theme/system";
import { CARD_SKELETONS_ID, RESULTS_GRID_ID } from "~/App/SearchPage/ResultsScreen/SearchResults/constants";
import {
    PAGE_BACK_TRANSITION,
    PAGE_FORWARD_TRANSITION,
} from "~/App/SearchPage/ResultsScreen/SearchResults/ResultsList/constants";

// How far the new page slides from.
const SLIDE = "2rem";

// Every card of another page is new, so the grid slides as a whole. The old page goes at once, with the rest of the
// results (ui-kit/theme), and the new one slides in from `offset`, so the two never lie on top of each other.
const pageChangeStyles = (type: string, offset: string): CSSObject => {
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

// The next page comes from the right, the previous one from the left.
const pageForwardStyles = pageChangeStyles(PAGE_FORWARD_TRANSITION, SLIDE);
const pageBackStyles = pageChangeStyles(PAGE_BACK_TRANSITION, `-${SLIDE}`);

// The styles are built once: they depend on nothing of the render.
export const usePresenter = (): GlobalProps => {
    return { styles: [pageForwardStyles, pageBackStyles] };
};
