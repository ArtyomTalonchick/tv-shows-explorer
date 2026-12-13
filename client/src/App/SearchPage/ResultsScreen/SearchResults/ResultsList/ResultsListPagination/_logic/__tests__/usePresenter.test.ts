import { renderHook, waitFor } from "@testing-library/react";
import type { ShowsPage } from "@tv-shows-explorer/shared";
import { trackEvent } from "~/lib/activity";
import { withViewTransition } from "~/lib/viewTransition";
import { searchStore } from "~/stores/searchStore/searchStore";
import { clearSearch } from "~/tasks/search/clearSearch";
import {
    PAGE_BACK_TRANSITION,
    PAGE_FORWARD_TRANSITION,
} from "~/App/SearchPage/ResultsScreen/SearchResults/ResultsList/constants";
import { changePage } from "../_tasks/changePage";
import { showPageNotLoadedToast } from "../showPageNotLoadedToast";
import { usePresenter } from "../usePresenter";

// What `withViewTransition` gives back for the page change, as the pages pass it on.
const present = async (): Promise<void> => {};

vi.mock("../_tasks/changePage", () => ({ changePage: vi.fn(async () => {}) }));
vi.mock("../showPageNotLoadedToast", () => ({ showPageNotLoadedToast: vi.fn() }));
vi.mock("~/lib/activity", () => ({ trackEvent: vi.fn() }));
vi.mock("~/lib/viewTransition", () => ({ withViewTransition: vi.fn(() => present) }));

// Page 1 of the seven found shows, three on a page.
const PAGE: ShowsPage = { shows: [], genres: [], found: 7, genre: null, total: 7, page: 1, perPage: 3 };

const renderList = (state: { query: string; page: number }, data: ShowsPage = PAGE) => {
    searchStore.setState({ value: state.query, ...state, answer: { query: "dark", data, failed: false } });
    return renderHook(() => usePresenter()).result;
};

describe("ResultsListPagination usePresenter", () => {
    beforeEach(() => {
        clearSearch();
        vi.mocked(withViewTransition).mockClear();
        vi.mocked(trackEvent).mockClear();
    });

    it("pages the shows of the shown answer, and marks the asked page at once", () => {
        const result = renderList({ query: "dark", page: 2 });

        expect(result.current).toMatchObject({ page: 2, perPage: 3, total: 7 });
    });

    it("keeps the page of the shown answer marked while a new query waits and loads", () => {
        const result = renderList({ query: "dark s", page: 1 }, { ...PAGE, page: 3 });

        expect(result.current?.page).toBe(3);
    });

    it("hides the pages when every show fits on one", () => {
        const result = renderList({ query: "dark", page: 1 }, { ...PAGE, found: 3, total: 3 });

        expect(result.current).toBeNull();
    });

    it("reports the click of a page button by the page it opens", () => {
        const result = renderList({ query: "dark", page: 1 });

        result.current?.onPageChange(2);

        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("clicked", { target: "pageButton", data: { page: "2" } });
    });

    it("says so in a toast when the page fails to load, and reports the error", async () => {
        vi.mocked(changePage).mockRejectedValueOnce(new Error("502"));
        const result = renderList({ query: "dark", page: 1 });

        result.current?.onPageChange(2);

        await waitFor(() => expect(showPageNotLoadedToast).toHaveBeenCalledWith(2));
        expect(trackEvent).toHaveBeenCalledWith("errorShown", { error: "pageNotLoaded" });
    });

    it.each([
        { shown: 1, next: 2, type: PAGE_FORWARD_TRANSITION },
        { shown: 1, next: 3, type: PAGE_FORWARD_TRANSITION },
        { shown: 3, next: 2, type: PAGE_BACK_TRANSITION },
        { shown: 3, next: 1, type: PAGE_BACK_TRANSITION },
    ])("slides the grid from page $shown to page $next as $type", async ({ shown, next, type }) => {
        const result = renderList({ query: "dark", page: shown }, { ...PAGE, page: shown });

        result.current?.onPageChange(next);

        await waitFor(() => expect(changePage).toHaveBeenCalledWith(next, present));
        expect(withViewTransition).toHaveBeenCalledExactlyOnceWith(type);
    });

    it("takes the direction from the page on screen, not from one asked and still loading", async () => {
        const result = renderList({ query: "dark", page: 1 }, { ...PAGE, page: 3 });

        result.current?.onPageChange(2);

        await waitFor(() => expect(withViewTransition).toHaveBeenCalledExactlyOnceWith(PAGE_BACK_TRANSITION));
    });
});
