import { getAskedGenre } from "~/stores/searchStore";
import { searchStore } from "~/stores/searchStore/searchStore";
import { loadShows } from "~/tasks/search/loadShows/loadShows";
import { selectGenre } from "../selectGenre";

vi.mock("~/tasks/search/loadShows/loadShows", () => ({ loadShows: vi.fn(async () => {}) }));

const present = async (show: () => void): Promise<void> => show();

describe("selectGenre", () => {
    beforeEach(() => {
        searchStore.setState({ query: "dark", genre: null, page: 3 });
        vi.mocked(loadShows).mockClear();
    });

    it("loads the shows of a genre from page 1, shown through present", async () => {
        await selectGenre("Drama", present);

        expect(searchStore.getState()).toMatchObject({ genre: "Drama", page: 1 });
        expect(loadShows).toHaveBeenCalledExactlyOnceWith({ onFailure: "keepShown", present });
    });

    it("resets the filter on the selected genre again, as «All» does", async () => {
        searchStore.setState({ genre: "Drama" });

        await selectGenre("Drama", present);

        expect(getAskedGenre()).toBeNull();
        expect(loadShows).toHaveBeenCalledTimes(1);
    });
});
