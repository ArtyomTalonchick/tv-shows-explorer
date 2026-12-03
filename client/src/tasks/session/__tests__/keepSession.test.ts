import type { Favorite, SessionResponse } from "@tv-shows-explorer/shared";
import { getFavorites } from "~/stores/favoritesStore";
import { favoritesStore } from "~/stores/favoritesStore/favoritesStore";
import { NO_SESSION, sessionStore } from "~/stores/sessionStore/sessionStore";
import { keepSession } from "../keepSession";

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

describe("keepSession", () => {
    beforeEach(() => {
        sessionStore.setState(NO_SESSION);
        favoritesStore.setState({ favorites: [], removed: [] });
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
    });

    it("keeps the session and loads the user's favourites with its access token", async () => {
        const fetchMock = vi.fn(async () => new Response(JSON.stringify([DARK])));
        vi.stubGlobal("fetch", fetchMock);

        await keepSession(SESSION, null);

        const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
        expect(url).toBe("/api/favorites");
        expect(new Headers(init.headers).get("Authorization")).toBe("Bearer access");
        expect(sessionStore.getState()).toEqual(SESSION);
        expect(getFavorites()).toEqual([DARK]);
    });

    it("keeps the session with no favourites, and does not reject, when the load fails", async () => {
        vi.stubGlobal("fetch", async () => new Response(JSON.stringify({ error: "busy" }), { status: 502 }));

        await expect(keepSession(SESSION, DARK)).resolves.toBeUndefined();
        expect(sessionStore.getState()).toEqual(SESSION);
        expect(getFavorites()).toEqual([]);
    });

    it("adds the show bookmarked as a guest once the list is loaded", async () => {
        const older = { ...DARK, id: 1, addedAt: 1 };
        vi.spyOn(Date, "now").mockReturnValue(DARK.addedAt);
        const fetchMock = vi
            .fn()
            .mockResolvedValueOnce(new Response(JSON.stringify([older])))
            .mockResolvedValueOnce(new Response(JSON.stringify(DARK)));
        vi.stubGlobal("fetch", fetchMock);

        await keepSession(SESSION, DARK);

        expect(getFavorites()).toEqual([DARK, older]);
        const sent = fetchMock.mock.calls.map(([url, init]) => `${(init as RequestInit).method ?? "GET"} ${url}`);
        expect(sent).toEqual(["GET /api/favorites", `PUT /api/favorites/${DARK.id}`]);
    });

    it("does not reject when adding the bookmarked show fails, and leaves it out", async () => {
        const fetchMock = vi
            .fn()
            .mockResolvedValueOnce(new Response(JSON.stringify([])))
            .mockResolvedValueOnce(new Response(JSON.stringify({ error: "busy" }), { status: 502 }));
        vi.stubGlobal("fetch", fetchMock);

        await expect(keepSession(SESSION, DARK)).resolves.toBeUndefined();
        expect(getFavorites()).toEqual([]);
    });
});
