import type { ShowsPage } from "@tv-shows-explorer/shared";
import { getAnswer, setValueInStore } from "~/stores/searchStore";
import { searchStore } from "~/stores/searchStore/searchStore";
import { clearSearch } from "~/tasks/search/clearSearch";
import { changeQuery } from "../changeQuery";

const ANSWER = { query: "dark", data: null, failed: true };
const PAGE: ShowsPage = { shows: [], genres: [], found: 3, genre: null, total: 3, page: 1, perPage: 3 };
const FOUND = { query: "dark", data: PAGE, failed: false };

const present = vi.fn(async (change: () => void): Promise<void> => {
    change();
});

describe("changeQuery", () => {
    beforeEach(() => {
        clearSearch();
        present.mockClear();
    });

    it("keeps what the field holds, and the found shows until the new answer", () => {
        searchStore.setState({ query: "dark", answer: FOUND });

        changeQuery("dark s", present);

        expect(searchStore.getState()).toMatchObject({ value: "dark s", query: "dark", answer: FOUND });
    });

    it.each([
        ["an empty answer", { query: "dark", data: { ...PAGE, found: 0 }, failed: false }],
        ["a failed answer", ANSWER],
    ])("drops %s as soon as another query is typed", (_, answer) => {
        searchStore.setState({ query: "dark", answer });

        changeQuery("dark s", present);

        expect(searchStore.getState()).toMatchObject({ value: "dark s", query: "dark", answer: null });
        expect(present).toHaveBeenCalledOnce();
    });

    it("drops nothing when the field holds the query again by the time present runs the change", () => {
        searchStore.setState({ query: "dark", answer: ANSWER });
        const later = (change: () => void): Promise<void> => {
            setValueInStore("dark");
            change();
            return Promise.resolve();
        };

        changeQuery("dark s", later);

        expect(getAnswer()).toBe(ANSWER);
    });

    it("asks present for nothing once the answer has been dropped", () => {
        searchStore.setState({ query: "dark", answer: null });

        changeQuery("dark s", present);

        expect(present).not.toHaveBeenCalled();
    });

    it("keeps a failed answer while the field holds its query", () => {
        searchStore.setState({ query: "dark", answer: ANSWER });

        changeQuery("dark ", present);

        expect(getAnswer()).toBe(ANSWER);
    });

    it("stops the search at once when the field holds nothing but spaces", () => {
        const request = new AbortController();
        searchStore.setState({ value: "dark", query: "dark", page: 2, request, answer: ANSWER });

        changeQuery("  ", present);

        expect(request.signal.aborted).toBe(true);
        expect(searchStore.getState()).toMatchObject({
            value: "  ",
            query: "",
            page: 1,
            request: null,
            answer: null,
        });
    });
});
