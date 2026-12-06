import { searchStore } from "~/stores/searchStore/searchStore";
import { loadShows } from "~/tasks/search/loadShows/loadShows";
import { reloadFirstPage } from "../reloadFirstPage";

vi.mock("~/tasks/search/loadShows/loadShows", () => ({ loadShows: vi.fn(async () => {}) }));

const present = async (show: () => void): Promise<void> => show();

describe("reloadFirstPage", () => {
    it("loads page 1 of the genre again, late at once, the answer shown through present", async () => {
        searchStore.setState({ query: "dark", genre: "Drama", page: 3 });

        await reloadFirstPage(present);

        expect(searchStore.getState()).toMatchObject({ genre: "Drama", page: 1 });
        expect(loadShows).toHaveBeenCalledExactlyOnceWith({ markLate: "atOnce", present });
    });
});
