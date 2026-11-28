import type { Favorite, SessionResponse } from "@tv-shows-explorer/shared";
import { getFavorites } from "~/stores/favoritesStore";
import { favoritesStore } from "~/stores/favoritesStore/favoritesStore";
import { NO_SESSION, sessionStore } from "~/stores/sessionStore/sessionStore";
import { signOut } from "../signOut";

const SESSION: SessionResponse = {
    accessToken: "access",
    refreshToken: "refresh",
    user: { id: "u1", email: "anna@example.com" },
};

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

describe("signOut", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("forgets the session and the user's favourites, and sends no request", () => {
        const fetchMock = vi.fn();
        vi.stubGlobal("fetch", fetchMock);
        sessionStore.setState(SESSION);
        favoritesStore.setState({ favorites: [DARK] });

        signOut();

        expect(sessionStore.getState()).toEqual(NO_SESSION);
        expect(getFavorites()).toEqual([]);
        expect(fetchMock).not.toHaveBeenCalled();
    });
});
