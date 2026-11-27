import { keyframes } from "@emotion/react";
import type { CSSObject, GlobalProps } from "@emotion/react";
import { viewTransitionTypeSelector } from "~/lib/screen/viewTransitionTypeSelector";
import { system } from "~/lib/theme/system";
import { SEARCH_BAR_ID } from "~/App/SearchPage/ResultsScreen/constants";
import {
    PAGE_BACK_TRANSITION,
    PAGE_FORWARD_TRANSITION,
    RESULTS_GRID_ID,
} from "~/App/SearchPage/ResultsScreen/SearchResults/ResultsList/constants";

// How far the new page slides from.
const SLIDE = "2rem";

// Every card of another page is new, so the grid slides as a whole. The old page goes at once, with the rest of the
// results (lib/theme), and the new one slides in from `offset`, so the two never lie on top of each other.
const pageChangeStyles = (type: string, offset: string): CSSObject => {
    return {
        [viewTransitionTypeSelector(type)]: {
            [`& #${RESULTS_GRID_ID}`]: {
                viewTransitionName: "results-grid",
            },
            // The grid passes under the header, as on a scroll: it is named and raised with its own named logo and
            // field.
            [`& #${SEARCH_BAR_ID}`]: {
                viewTransitionName: SEARCH_BAR_ID,
            },
            [`&::view-transition-group(${SEARCH_BAR_ID}), &::view-transition-group(logo), &::view-transition-group(search-field)`]:
                {
                    zIndex: 1,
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
