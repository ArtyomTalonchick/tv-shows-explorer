import { ChakraProvider } from "@chakra-ui/react";
import { fireEvent, render, screen } from "@testing-library/react";
import type { Favorite, SessionResponse } from "@tv-shows-explorer/shared";
import { system } from "~/ui-kit/theme/system";
import { favoritesStore } from "~/stores/favoritesStore/favoritesStore";
import { sessionStore } from "~/stores/sessionStore/sessionStore";
import { FavoriteToggle } from "../FavoriteToggle";

const DARK: Favorite = {
    id: 17861,
    name: "Dark",
    genres: ["Drama"],
    premiered: "2017-12-01",
    ended: "2020-06-27",
    image: null,
    url: "https://www.tvmaze.com/shows/17861/dark",
    addedAt: 1763300000000,
};

const SESSION: SessionResponse = {
    accessToken: "access",
    refreshToken: "refresh",
    user: { id: "u1", email: "anna@example.com" },
};

const renderToggle = () =>
    render(
        <ChakraProvider value={system}>
            <FavoriteToggle show={DARK} />
        </ChakraProvider>,
    );

describe("FavoriteToggle", () => {
    beforeEach(() => {
        favoritesStore.setState({ favorites: [] });
        sessionStore.setState(SESSION);
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("is a toggle button named by what a press does", () => {
        favoritesStore.setState({ favorites: [DARK] });
        const fetchMock = vi.fn(() => new Promise<Response>(() => {}));
        vi.stubGlobal("fetch", fetchMock);
        renderToggle();

        const toggle = screen.getByRole("button", { name: "Remove Dark from favourites", pressed: true });
        fireEvent.click(toggle);

        expect(fetchMock).toHaveBeenCalledWith("/api/favorites/17861", expect.objectContaining({ method: "DELETE" }));
    });

    it("changes at once and answers every press, while the request is on its way", () => {
        vi.stubGlobal(
            "fetch",
            vi.fn(() => new Promise<Response>(() => {})),
        );
        renderToggle();

        const toggle = screen.getByRole("button", { name: "Add Dark to favourites", pressed: false });
        fireEvent.click(toggle);
        expect(toggle).toHaveAttribute("aria-pressed", "true");
        fireEvent.click(toggle);

        expect(toggle).toHaveAttribute("aria-pressed", "false");
        expect(toggle).not.toHaveAttribute("aria-busy");
        expect(toggle).toBeEnabled();
    });

    it("marks its click with the show, its place and what the press does", () => {
        vi.stubGlobal(
            "fetch",
            vi.fn(() => new Promise<Response>(() => {})),
        );
        renderToggle();

        const toggle = screen.getByRole("button", { name: "Add Dark to favourites" });
        expect(toggle).toHaveAttribute("data-activity", "favoriteToggle");
        expect(toggle).toHaveAttribute("data-activity-show-id", "17861");
        expect(toggle).toHaveAttribute("data-activity-show-name", "Dark");
        expect(toggle).toHaveAttribute("data-activity-place", "card");
        expect(toggle).toHaveAttribute("data-activity-action", "add");
        fireEvent.click(toggle);

        expect(toggle).toHaveAttribute("data-activity-action", "remove");
    });
});
