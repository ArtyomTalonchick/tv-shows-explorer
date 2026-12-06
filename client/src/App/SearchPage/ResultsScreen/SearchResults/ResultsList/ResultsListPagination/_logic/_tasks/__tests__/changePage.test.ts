import { searchStore } from "~/stores/searchStore/searchStore";
import { loadShows } from "~/tasks/search/loadShows/loadShows";
import { changePage } from "../changePage";

vi.mock("~/tasks/search/loadShows/loadShows", () => ({ loadShows: vi.fn(async () => {}) }));

const present = async (show: () => void): Promise<void> => show();

describe("changePage", () => {
    it("loads another page of the genre, shown through present", async () => {
        searchStore.setState({ query: "dark", genre: "Drama", page: 1 });

        await changePage(2, present);

        expect(searchStore.getState()).toMatchObject({ genre: "Drama", page: 2 });
        expect(loadShows).toHaveBeenCalledExactlyOnceWith({ onFailure: "keepShown", present });
    });
});
