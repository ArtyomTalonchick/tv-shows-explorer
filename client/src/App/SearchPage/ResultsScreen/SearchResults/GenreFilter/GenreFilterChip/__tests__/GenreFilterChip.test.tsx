import { ChakraProvider } from "@chakra-ui/react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import type { ShowsPage } from "@tv-shows-explorer/shared";
import { trackEvent } from "~/lib/activity";
import { withViewTransition } from "~/lib/viewTransition";
import { system } from "~/ui-kit/theme/system";
import { showToast } from "~/ui-kit/toast/showToast";
import { searchStore } from "~/stores/searchStore/searchStore";
import { clearSearch } from "~/tasks/search/clearSearch";
import { RESULTS_CHANGE_TRANSITION } from "~/App/SearchPage/constants";
import { GenreFilterChip } from "../GenreFilterChip";
import { selectGenre } from "../_logic/_tasks/selectGenre";

// What `withViewTransition` gives back for the genre change, as the chips pass it on.
const present = async (): Promise<void> => {};

vi.mock("../_logic/_tasks/selectGenre", () => ({ selectGenre: vi.fn(async () => {}) }));
vi.mock("~/lib/activity", async (importOriginal) => ({
    ...(await importOriginal<typeof import("~/lib/activity")>()),
    trackEvent: vi.fn(),
}));
vi.mock("~/ui-kit/toast/showToast", () => ({ showToast: vi.fn() }));
vi.mock("~/lib/viewTransition", () => ({ withViewTransition: vi.fn(() => present) }));

const PAGE: ShowsPage = { shows: [], genres: [], found: 4, genre: null, total: 4, page: 1, perPage: 3 };

// «All» and «Drama», with `genre` asked for the query `query`; the shown answer is of «dark».
const renderChips = (genre: string | null, query = "dark"): void => {
    searchStore.setState({ value: query, query, genre, answer: { query: "dark", data: PAGE, failed: false } });
    render(
        <ChakraProvider value={system}>
            <GenreFilterChip genre={null} count={4} />
            <GenreFilterChip genre="Drama" count={3} />
        </ChakraProvider>,
    );
};

const isPressed = (name: string): string | null => screen.getByRole("button", { name }).getAttribute("aria-pressed");

describe("GenreFilterChip", () => {
    beforeEach(() => {
        clearSearch();
        vi.mocked(selectGenre).mockClear();
        vi.mocked(withViewTransition).mockClear();
    });

    it("marks «All» with no genre selected", () => {
        renderChips(null);

        expect(isPressed("All 4")).toBe("true");
        expect(isPressed("Drama 3")).toBe("false");
    });

    it("marks the asked genre at once", () => {
        renderChips("Drama");

        expect(isPressed("Drama 3")).toBe("true");
        expect(isPressed("All 4")).toBe("false");
    });

    it("keeps the genre of the shown answer marked while a new query waits and loads", () => {
        renderChips("Drama", "dark s");

        expect(isPressed("All 4")).toBe("true");
    });

    it("asks for its genre, and «All» for all the shows", () => {
        renderChips("Drama");

        fireEvent.click(screen.getByRole("button", { name: "Drama 3" }));
        fireEvent.click(screen.getByRole("button", { name: "All 4" }));

        expect(withViewTransition).toHaveBeenCalledWith(RESULTS_CHANGE_TRANSITION);
        expect(vi.mocked(selectGenre).mock.calls).toEqual([
            ["Drama", present],
            [null, present],
        ]);
    });

    it.each([
        ["Drama 3", "Drama"],
        ["All 4", "All"],
    ])("marks the chip «%s» for tracking by its genre", (name, genre) => {
        renderChips(null);

        const chip = screen.getByRole("button", { name });
        expect(chip).toHaveAttribute("data-activity", "genreChip");
        expect(chip).toHaveAttribute("data-activity-genre", genre);
    });

    it("says so in a toast when the genre fails to load, and reports the error", async () => {
        vi.mocked(selectGenre).mockRejectedValueOnce(new Error("502"));
        renderChips(null);

        fireEvent.click(screen.getByRole("button", { name: "Drama 3" }));

        await waitFor(() => expect(showToast).toHaveBeenCalledWith(expect.objectContaining({ urgent: true })));
        expect(trackEvent).toHaveBeenCalledExactlyOnceWith("errorShown", { error: "genreNotChanged" });
    });
});
