import type { GlobalProps } from "@emotion/react";
import {
    PAGE_BACK_TRANSITION,
    PAGE_FORWARD_TRANSITION,
} from "~/App/SearchPage/ResultsScreen/SearchResults/ResultsList/constants";
import { pageChangeStyles } from "./_utils/pageChangeStyles";

// How far the new page slides from.
const SLIDE = "2rem";

// The next page comes from the right, the previous one from the left.
const pageForwardStyles = pageChangeStyles(PAGE_FORWARD_TRANSITION, SLIDE);
const pageBackStyles = pageChangeStyles(PAGE_BACK_TRANSITION, `-${SLIDE}`);

// The styles are built once: they depend on nothing of the render.
export const usePresenter = (): GlobalProps => {
    return { styles: [pageForwardStyles, pageBackStyles] };
};
