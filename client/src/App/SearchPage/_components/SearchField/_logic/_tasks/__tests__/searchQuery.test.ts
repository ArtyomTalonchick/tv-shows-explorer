import type { ShowsPage } from "@tv-shows-explorer/shared";
import { trackQueryTyped, trackSearchDone, trackSearchFailed } from "~/lib/activity";
import { searchStore } from "~/stores/searchStore/searchStore";
import { clearSearch } from "~/tasks/search/clearSearch";
import { loadShows } from "~/tasks/search/loadShows/loadShows";
import { searchQuery } from "../searchQuery";

vi.mock("~/tasks/search/loadShows/loadShows", () => ({ loadShows: vi.fn(async () => null) }));
vi.mock("~/lib/activity", () => ({ trackQueryTyped: vi.fn(), trackSearchDone: vi.fn(), trackSearchFailed: vi.fn() }));

const present = async (change: () => void): Promise<void> => {
    change();
};

describe("searchQuery", () => {
    beforeEach(() => {
        clearSearch();
        vi.mocked(loadShows).mockClear();
        vi.mocked(trackQueryTyped).mockClear();
        vi.mocked(trackSearchDone).mockClear();
        vi.mocked(trackSearchFailed).mockClear();
    });

    it("searches for the trimmed field from all its shows on page 1", async () => {
        searchStore.setState({ value: " dark ", query: "dar", genre: "Drama", page: 2 });

        await searchQuery(present);

        expect(searchStore.getState()).toMatchObject({ query: "dark", genre: null, page: 1 });
        expect(loadShows).toHaveBeenCalledExactlyOnceWith({ present });
        expect(trackQueryTyped).toHaveBeenCalledExactlyOnceWith("dark");
    });

    it("tracks the search done with the number of the shows found, once they are shown", async () => {
        const data: ShowsPage = { shows: [], genres: [], found: 0, genre: null, total: 0, page: 1, perPage: 3 };
        vi.mocked(loadShows).mockResolvedValueOnce({ data, failure: null });
        searchStore.setState({ value: "qwzx" });

        await searchQuery(present);

        expect(trackSearchDone).toHaveBeenCalledExactlyOnceWith("qwzx", 0);
        expect(trackSearchFailed).not.toHaveBeenCalled();
    });

    it("tracks the search failed with its reason, once the failure is shown", async () => {
        vi.mocked(loadShows).mockResolvedValueOnce({ data: null, failure: "tvmaze" });
        searchStore.setState({ value: "dark" });

        await searchQuery(present);

        expect(trackSearchFailed).toHaveBeenCalledExactlyOnceWith("dark", "tvmaze");
        expect(trackSearchDone).not.toHaveBeenCalled();
    });

    it("tracks no answer when a later search took its place", async () => {
        searchStore.setState({ value: "dark" });

        await searchQuery(present);

        expect(trackSearchDone).not.toHaveBeenCalled();
        expect(trackSearchFailed).not.toHaveBeenCalled();
    });

    it.each([
        ["an empty field", "  ", ""],
        ["the query already searched for", "dark ", "dark"],
    ])("asks nothing for %s", async (_, value, query) => {
        searchStore.setState({ value, query, genre: "Drama", answer: { query, data: null, failed: true } });

        await searchQuery(present);

        expect(searchStore.getState()).toMatchObject({ query, genre: "Drama" });
        expect(loadShows).not.toHaveBeenCalled();
        expect(trackQueryTyped).not.toHaveBeenCalled();
    });

    it("asks again for the query already searched for when its answer was dropped while typing", async () => {
        searchStore.setState({ value: "dark", query: "dark", answer: null, isLoading: false });

        await searchQuery(present);

        expect(loadShows).toHaveBeenCalledTimes(1);
    });

    it("asks nothing for the query already on its way", async () => {
        searchStore.setState({ value: "dark", query: "dark", answer: null, isLoading: true });

        await searchQuery(present);

        expect(loadShows).not.toHaveBeenCalled();
    });
});
