import { RESULTS_GRID_ID } from "~/App/SearchPage/ResultsScreen/SearchResults/constants";
import {
    PAGE_BACK_TRANSITION,
    PAGE_FORWARD_TRANSITION,
} from "~/App/SearchPage/ResultsScreen/SearchResults/ResultsList/constants";
import type { PaginationProps } from "~/ui-kit/Pagination/Pagination";
import { trackEvent } from "~/lib/activity";
import { scrollToTopIfAbove } from "~/lib/scroll";
import { withViewTransition } from "~/lib/viewTransition";
import { getAnswer, useAnswer, useIsAnswerCurrent, useAskedPage } from "~/stores/searchStore";
import { getPageCount } from "./_utils/getPageCount";
import { changePage } from "./_tasks/changePage";
import { formatShownRange } from "./_utils/formatShownRange";
import { showPageNotLoadedToast } from "./showPageNotLoadedToast";

// The props of the pages, or null when every show fits on one page.
export const usePresenter = (): PaginationProps | null => {
    const isCurrent = useIsAnswerCurrent();
    const page = useAskedPage();
    const answer = useAnswer();
    const data = answer?.data ?? null;
    const total = data?.total ?? 0;
    const perPage = data?.perPage ?? 1;

    if (getPageCount(total, perPage) <= 1) {
        return null;
    }

    // The pages are switched below the cards: when the cards start above the screen, bring them into view. The grid
    // slides by the direction from the page on screen at the press: not the one of this render, nor one still loading.
    const handlePageChange = async (next: number): Promise<void> => {
        trackEvent("clicked", { target: "pageButton", data: { page: String(next) } });
        scrollToTopIfAbove(document.getElementById(RESULTS_GRID_ID));
        const shown = getAnswer()?.data?.page ?? 1;
        const type = next > shown ? PAGE_FORWARD_TRANSITION : PAGE_BACK_TRANSITION;
        try {
            await changePage(next, withViewTransition(type));
        } catch {
            trackEvent("errorShown", { error: "pageNotLoaded" });
            showPageNotLoadedToast(next);
        }
    };

    return {
        // Another page of the shown query is marked as soon as it is asked; while a new query waits and loads, the
        // shown results keep their own.
        page: isCurrent ? page : (data?.page ?? 1),
        perPage,
        total,
        onPageChange: (next) => void handlePageChange(next),
        formatRange: formatShownRange,
    };
};
