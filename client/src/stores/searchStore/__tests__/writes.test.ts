import type { ShowsPage } from "@tv-shows-explorer/shared";
import { searchStore } from "../searchStore";
import {
    finishRequestInStore,
    forgetSearchInStore,
    keepShownInStore,
    markLateInStore,
    startRequestInStore,
} from "../writes";

const PAGE: ShowsPage = { shows: [], genres: [], genre: "Drama", found: 12, total: 4, page: 2, perPage: 2 };

describe("searchStore writes", () => {
    it("forgets the search, keeping what the field holds", () => {
        searchStore.setState({ value: "dark", query: "dark", genre: "Drama", page: 2, isLoading: true });

        forgetSearchInStore();

        expect(searchStore.getState()).toMatchObject({
            value: "dark",
            query: "",
            genre: null,
            page: 1,
            isLoading: false,
        });
    });

    it("ends the request and asks the genre and the page of the shown answer again", () => {
        searchStore.setState({ genre: "Comedy", page: 1, request: new AbortController(), isLoading: true });

        keepShownInStore(PAGE);

        expect(searchStore.getState()).toMatchObject({ genre: "Drama", page: 2, request: null, isLoading: false });
    });

    it("drops found shows of another query when the answer is late, so the results show the loading state", () => {
        searchStore.setState({ query: "dark matter", answer: { query: "dark", data: PAGE, failed: false } });

        markLateInStore();

        expect(searchStore.getState().answer).toBeNull();
    });

    it("keeps found shows of the query when another genre or page is late, marking them late", () => {
        const shown = { query: "dark", data: PAGE, failed: false };
        searchStore.setState({ query: "dark", answer: shown, isLate: false });

        markLateInStore();

        expect(searchStore.getState()).toMatchObject({ answer: shown, isLate: true });
    });

    it.each([
        ["a new request starts", () => startRequestInStore(new AbortController(), null)],
        ["the request answers", () => finishRequestInStore({ query: "dark", data: PAGE, failed: false })],
        ["the shown page is kept after a failure", () => keepShownInStore(PAGE)],
    ])("ends the late wait when %s", (_, write) => {
        searchStore.setState({ isLate: true });

        write();

        expect(searchStore.getState().isLate).toBe(false);
    });
});
