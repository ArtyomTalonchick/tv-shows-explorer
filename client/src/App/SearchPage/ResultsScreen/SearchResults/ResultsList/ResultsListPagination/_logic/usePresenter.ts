import {
    PAGE_BACK_TRANSITION,
    PAGE_FORWARD_TRANSITION,
    RESULTS_GRID_ID,
} from "~/App/SearchPage/ResultsScreen/SearchResults/ResultsList/constants";
import type { PaginationProps } from "~/lib/ui-kit/Pagination/Pagination";
import { getPageCount } from "~/lib/pagination/getPageCount";
import { scrollToTopIfAbove } from "~/lib/screen/scrollToTopIfAbove";
import { withViewTransition } from "~/lib/screen/withViewTransition";
import { useSearchStore } from "~/stores/useSearchStore";
import { changePage } from "./_tasks/changePage";
import { formatShownRange } from "./formatShownRange";
import { showPageNotLoadedToast } from "./showPageNotLoadedToast";

// The props of the pages, or null when every show fits on one page.
export const usePresenter = (): PaginationProps | null => {
    const query = useSearchStore((state) => state.query);
    const page = useSearchStore((state) => state.page);
    const answer = useSearchStore((state) => state.answer);
    const data = answer?.data ?? null;
    const total = data?.total ?? 0;
    const perPage = data?.perPage ?? 1;

    if (getPageCount(total, perPage) <= 1) {
        return null;
    }

    // The pages are switched below the cards: when the cards start above the screen, bring them into view. The grid
    // slides by the direction from the page on screen at the press: not the one of this render, nor one still loading.
    const handlePageChange = async (next: number): Promise<void> => {
        scrollToTopIfAbove(document.getElementById(RESULTS_GRID_ID));
        const shown = useSearchStore.getState().answer?.data?.page ?? 1;
        const type = next > shown ? PAGE_FORWARD_TRANSITION : PAGE_BACK_TRANSITION;
        try {
            await changePage(next, withViewTransition(type));
        } catch {
            showPageNotLoadedToast(next);
        }
    };

    return {
        // Another page of the shown query is marked as soon as it is asked; while a new query waits and loads, the
        // shown results keep their own.
        page: answer?.query === query ? page : (data?.page ?? 1),
        perPage,
        total,
        onPageChange: (next) => void handlePageChange(next),
        formatRange: formatShownRange,
    };
};
